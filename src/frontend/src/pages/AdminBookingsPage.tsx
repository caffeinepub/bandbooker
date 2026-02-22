import { useGetAllBookings } from '../hooks/useQueries';
import { useIsAdmin } from '../hooks/useIsAdmin';
import { Loader2, Calendar, Mail, Phone, MapPin, Users, Music2, Clock } from 'lucide-react';
import AccessDeniedScreen from '../components/AccessDeniedScreen';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Separator } from '../components/ui/separator';

export default function AdminBookingsPage() {
  const { isAdmin, isLoading: adminLoading } = useIsAdmin();
  const { data: bookings, isLoading: bookingsLoading } = useGetAllBookings();

  if (adminLoading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <Loader2 className="h-12 w-12 animate-spin text-stage-orange" />
      </div>
    );
  }

  if (!isAdmin) {
    return <AccessDeniedScreen />;
  }

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Booking Requests</h1>
          <p className="text-muted-foreground text-lg">
            Manage all booking requests from clients
          </p>
        </div>

        {bookingsLoading && (
          <div className="flex justify-center items-center py-20">
            <Loader2 className="h-12 w-12 animate-spin text-stage-orange" />
          </div>
        )}

        {bookings && bookings.length === 0 && (
          <Card>
            <CardContent className="py-12 text-center">
              <p className="text-muted-foreground text-lg">No booking requests yet</p>
            </CardContent>
          </Card>
        )}

        {bookings && bookings.length > 0 && (
          <div className="space-y-6">
            {bookings.map((booking, index) => (
              <Card key={index} className="overflow-hidden">
                <CardHeader className="bg-muted/30">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div>
                      <CardTitle className="text-2xl">{booking.applicantName}</CardTitle>
                      <CardDescription className="text-base mt-1">
                        {booking.eventType} • {new Date(booking.eventDate).toLocaleDateString('en-US', { 
                          year: 'numeric', 
                          month: 'long', 
                          day: 'numeric' 
                        })}
                      </CardDescription>
                    </div>
                    <Badge variant="outline" className="w-fit">
                      {booking.eventLocation === 'indoor' ? 'Indoor Event' : 'Outdoor Event'}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="pt-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Contact Information */}
                    <div className="space-y-3">
                      <h3 className="font-semibold text-lg mb-3">Contact Information</h3>
                      <div className="flex items-center gap-3 text-sm">
                        <Phone className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                        <span>{booking.contactNumber}</span>
                      </div>
                      <div className="flex items-center gap-3 text-sm">
                        <Mail className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                        <span className="break-all">{booking.email}</span>
                      </div>
                      <div className="flex items-start gap-3 text-sm">
                        <MapPin className="h-4 w-4 text-muted-foreground flex-shrink-0 mt-0.5" />
                        <span>{booking.venue}</span>
                      </div>
                    </div>

                    {/* Event Details */}
                    <div className="space-y-3">
                      <h3 className="font-semibold text-lg mb-3">Event Details</h3>
                      <div className="flex items-center gap-3 text-sm">
                        <Users className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                        <span>{booking.numGuests.toString()} guests</span>
                      </div>
                      <div className="flex items-center gap-3 text-sm">
                        <Clock className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                        <span>{booking.duration.toString()} hours</span>
                      </div>
                      <div className="flex items-center gap-3 text-sm">
                        <Calendar className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                        <span>{booking.eventDate}</span>
                      </div>
                    </div>

                    {/* Band Requirements */}
                    <div className="space-y-3">
                      <h3 className="font-semibold text-lg mb-3">Band Requirements</h3>
                      <div className="flex items-center gap-3 text-sm">
                        <Music2 className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                        <span>{booking.numMusicians.toString()} musicians</span>
                      </div>
                      <div className="flex items-center gap-3 text-sm">
                        <Users className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                        <span>{booking.numVocalists.toString()} vocalists</span>
                      </div>
                    </div>

                    {/* Amenities */}
                    <div className="space-y-3">
                      <h3 className="font-semibold text-lg mb-3">Amenities Provided</h3>
                      <div className="flex flex-wrap gap-2">
                        {booking.soundSetup && <Badge variant="secondary">Sound Setup</Badge>}
                        {booking.travelAllowances && <Badge variant="secondary">Travel</Badge>}
                        {booking.lodging && <Badge variant="secondary">Lodging</Badge>}
                        {booking.food && <Badge variant="secondary">Food</Badge>}
                        {booking.drinksSnacks && <Badge variant="secondary">Drinks & Snacks</Badge>}
                        {!booking.soundSetup && !booking.travelAllowances && !booking.lodging && !booking.food && !booking.drinksSnacks && (
                          <span className="text-sm text-muted-foreground">None specified</span>
                        )}
                      </div>
                    </div>
                  </div>

                  {booking.specialNote && (
                    <>
                      <Separator className="my-6" />
                      <div>
                        <h3 className="font-semibold text-lg mb-2">Special Notes</h3>
                        <p className="text-sm text-muted-foreground whitespace-pre-line">
                          {booking.specialNote}
                        </p>
                      </div>
                    </>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
