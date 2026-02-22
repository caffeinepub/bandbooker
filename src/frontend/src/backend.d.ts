import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export class ExternalBlob {
    getBytes(): Promise<Uint8Array<ArrayBuffer>>;
    getDirectURL(): string;
    static fromURL(url: string): ExternalBlob;
    static fromBytes(blob: Uint8Array<ArrayBuffer>): ExternalBlob;
    withUploadProgress(onProgress: (percentage: number) => void): ExternalBlob;
}
export interface Band {
    id: string;
    background: string;
    video: ExternalBlob;
    name: string;
    description: string;
    image: ExternalBlob;
    gallery: Array<ExternalBlob>;
}
export interface BookingRequest {
    numVocalists: bigint;
    applicantName: string;
    duration: bigint;
    venue: string;
    food: boolean;
    email: string;
    numGuests: bigint;
    travelAllowances: boolean;
    numMusicians: bigint;
    specialNote: string;
    eventLocation: string;
    contactNumber: string;
    lodging: boolean;
    soundSetup: boolean;
    drinksSnacks: boolean;
    eventDate: string;
    eventType: string;
}
export interface UserProfile {
    name: string;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addBand(id: string, name: string, description: string, image: ExternalBlob, gallery: Array<ExternalBlob>, video: ExternalBlob, background: string): Promise<void>;
    addBookingRequest(request: BookingRequest): Promise<void>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    getAllBands(): Promise<Array<Band>>;
    getAllBookings(): Promise<Array<BookingRequest>>;
    getBand(id: string): Promise<Band>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
}
