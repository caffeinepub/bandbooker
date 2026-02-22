import Text "mo:core/Text";
import Runtime "mo:core/Runtime";
import Array "mo:core/Array";
import Principal "mo:core/Principal";
import MixinStorage "blob-storage/Mixin";
import Storage "blob-storage/Storage";
import Map "mo:core/Map";
import List "mo:core/List";
import Iter "mo:core/Iter";
import Order "mo:core/Order";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);
  include MixinStorage();

  public type UserProfile = {
    name : Text;
  };

  type Band = {
    id : Text;
    name : Text;
    description : Text;
    image : Storage.ExternalBlob;
    gallery : [Storage.ExternalBlob];
    video : Storage.ExternalBlob;
    background : Text;
  };

  type BookingRequest = {
    applicantName : Text;
    contactNumber : Text;
    email : Text;
    eventType : Text;
    numGuests : Nat;
    venue : Text;
    duration : Nat;
    eventDate : Text;
    eventLocation : Text;
    numMusicians : Nat;
    numVocalists : Nat;
    specialNote : Text;
    soundSetup : Bool;
    travelAllowances : Bool;
    lodging : Bool;
    food : Bool;
    drinksSnacks : Bool;
  };

  let userProfiles = Map.empty<Principal, UserProfile>();
  let bands = Map.empty<Text, Band>();
  let bookings = List.empty<BookingRequest>();

  module Band {
    public func compare(b1 : Band, b2 : Band) : Order.Order {
      Text.compare(b1.name, b2.name);
    };
  };

  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  public shared ({ caller }) func addBand(
    id : Text,
    name : Text,
    description : Text,
    image : Storage.ExternalBlob,
    gallery : [Storage.ExternalBlob],
    video : Storage.ExternalBlob,
    background : Text,
  ) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can add bands");
    };
    let band : Band = {
      id;
      name;
      description;
      image;
      gallery;
      video;
      background;
    };
    bands.add(id, band);
  };

  public query func getAllBands() : async [Band] {
    bands.values().toArray().sort();
  };

  public query func getBand(id : Text) : async Band {
    switch (bands.get(id)) {
      case (null) { Runtime.trap("Band not found") };
      case (?band) { band };
    };
  };

  public shared func addBookingRequest(request : BookingRequest) : async () {
    bookings.add(request);
  };

  public query ({ caller }) func getAllBookings() : async [BookingRequest] {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can view all bookings");
    };
    bookings.toArray();
  };
};
