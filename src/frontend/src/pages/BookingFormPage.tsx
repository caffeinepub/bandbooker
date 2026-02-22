import { useParams, useNavigate } from '@tanstack/react-router';
import { useGetBand } from '../hooks/useQueries';
import { useSubmitBooking } from '../hooks/useSubmitBooking';
import { Loader2, ArrowLeft, Calendar, Mail, Phone, MapPin, Users, Music2, Clock } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { Switch } from '../components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { useState } from 'react';

export default function BookingFormPage() {
  const { bandId } = useParams({ from: '/booking/$bandId' });
  const navigate = useNavigate();
  const { data: band, isLoading: bandLoading } = useGetBand(bandId);
  const { mutate: submitBooking, isPending } = useSubmitBooking();

  const [formData, setFormData] = useState({
    applicantName: '',
    contactNumber: '',
    email: '',
    eventType: '',
    numGuests: '',
    eventLocation: 'indoor',
    duration: '',
    eventDate: '',
    venue: '',
    numMusicians: '',
    numVocalists: '',
    specialNote: '',
    soundSetup: false,
    travelAllowances: false,
    lodging: false,
    food: false,
    drinksSnacks: false,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (field: string, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.applicantName.trim()) newErrors.applicantName = 'Name is required';
    if (!formData.contactNumber.trim()) newErrors.contactNumber = 'Contact number is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Invalid email format';
    if (!formData.eventType.trim()) newErrors.eventType = 'Event type is required';
    if (!formData.numGuests || parseInt(formData.numGuests) <= 0) newErrors.numGuests = 'Number of guests is required';
    if (!formData.duration || parseInt(formData.duration) <= 0) newErrors.duration = 'Duration is required';
    if (!formData.eventDate) newErrors.eventDate = 'Event date is required';
    if (!formData.venue.trim()) newErrors.venue = 'Venue is required';
    if (!formData.numMusicians || parseInt(formData.numMusicians) < 0) newErrors.numMusicians = 'Number of musicians is required';
    if (!formData.numVocalists || parseInt(formData.numVocalists) < 0) newErrors.numVocalists = 'Number of vocalists is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    submitBooking(
      {
        applicantName: formData.applicantName,
        contactNumber: formData.contactNumber,
        email: formData.email,
        eventType: formData.eventType,
        numGuests: BigInt(formData.numGuests),
        eventLocation: formData.eventLocation,
        duration: BigInt(formData.duration),
        eventDate: formData.eventDate,
        venue: formData.venue,
        numMusicians: BigInt(formData.numMusicians),
        numVocalists: BigInt(formData.numVocalists),
        specialNote: formData.specialNote,
        soundSetup: formData.soundSetup,
        travelAllowances: formData.travelAllowances,
        lodging: formData.lodging,
        food: formData.food,
        drinksSnacks: formData.drinksSnacks,
      },
      {
        onSuccess: () => {
          navigate({ to: '/booking/confirmation' });
        },
      }
    );
  };

  if (bandLoading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <Loader2 className="h-12 w-12 animate-spin text-stage-orange" />
      </div>
    );
  }

  if (!band) {
    return (
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center">
          <p className="text-destructive text-lg mb-4">Band not found</p>
          <Button onClick={() => navigate({ to: '/' })} variant="outline">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Bands
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
        <Button onClick={() => navigate({ to: '/band/$bandId', params: { bandId } })} variant="ghost" className="mb-6">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Band Details
        </Button>

        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Book {band.name}</h1>
          <p className="text-muted-foreground text-lg">
            Fill out the form below and we'll get back to you with availability and pricing
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Applicant Information */}
          <Card>
            <CardHeader>
              <CardTitle>Your Information</CardTitle>
              <CardDescription>Tell us about yourself</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="applicantName">Full Name *</Label>
                <Input
                  id="applicantName"
                  value={formData.applicantName}
                  onChange={(e) => handleChange('applicantName', e.target.value)}
                  placeholder="John Doe"
                  className={errors.applicantName ? 'border-destructive' : ''}
                />
                {errors.applicantName && <p className="text-sm text-destructive">{errors.applicantName}</p>}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="contactNumber">Contact Number *</Label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="contactNumber"
                      type="tel"
                      value={formData.contactNumber}
                      onChange={(e) => handleChange('contactNumber', e.target.value)}
                      placeholder="+1 234 567 8900"
                      className={`pl-10 ${errors.contactNumber ? 'border-destructive' : ''}`}
                    />
                  </div>
                  {errors.contactNumber && <p className="text-sm text-destructive">{errors.contactNumber}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email Address *</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      placeholder="john@example.com"
                      className={`pl-10 ${errors.email ? 'border-destructive' : ''}`}
                    />
                  </div>
                  {errors.email && <p className="text-sm text-destructive">{errors.email}</p>}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Event Details */}
          <Card>
            <CardHeader>
              <CardTitle>Event Details</CardTitle>
              <CardDescription>Tell us about your event</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="eventType">Type of Event *</Label>
                  <Select value={formData.eventType} onValueChange={(value) => handleChange('eventType', value)}>
                    <SelectTrigger className={errors.eventType ? 'border-destructive' : ''}>
                      <SelectValue placeholder="Select event type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="wedding">Wedding</SelectItem>
                      <SelectItem value="corporate">Corporate Event</SelectItem>
                      <SelectItem value="birthday">Birthday Party</SelectItem>
                      <SelectItem value="anniversary">Anniversary</SelectItem>
                      <SelectItem value="festival">Festival</SelectItem>
                      <SelectItem value="concert">Concert</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                  {errors.eventType && <p className="text-sm text-destructive">{errors.eventType}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="numGuests">Number of Guests *</Label>
                  <div className="relative">
                    <Users className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="numGuests"
                      type="number"
                      min="1"
                      value={formData.numGuests}
                      onChange={(e) => handleChange('numGuests', e.target.value)}
                      placeholder="100"
                      className={`pl-10 ${errors.numGuests ? 'border-destructive' : ''}`}
                    />
                  </div>
                  {errors.numGuests && <p className="text-sm text-destructive">{errors.numGuests}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="eventDate">Event Date *</Label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="eventDate"
                      type="date"
                      value={formData.eventDate}
                      onChange={(e) => handleChange('eventDate', e.target.value)}
                      className={`pl-10 ${errors.eventDate ? 'border-destructive' : ''}`}
                    />
                  </div>
                  {errors.eventDate && <p className="text-sm text-destructive">{errors.eventDate}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="duration">Duration (hours) *</Label>
                  <div className="relative">
                    <Clock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="duration"
                      type="number"
                      min="1"
                      value={formData.duration}
                      onChange={(e) => handleChange('duration', e.target.value)}
                      placeholder="4"
                      className={`pl-10 ${errors.duration ? 'border-destructive' : ''}`}
                    />
                  </div>
                  {errors.duration && <p className="text-sm text-destructive">{errors.duration}</p>}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="venue">Venue Address *</Label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="venue"
                    value={formData.venue}
                    onChange={(e) => handleChange('venue', e.target.value)}
                    placeholder="123 Main St, City, State"
                    className={`pl-10 ${errors.venue ? 'border-destructive' : ''}`}
                  />
                </div>
                {errors.venue && <p className="text-sm text-destructive">{errors.venue}</p>}
              </div>

              <div className="space-y-2">
                <Label>Event Location Type *</Label>
                <div className="flex gap-4">
                  <label className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="radio"
                      name="eventLocation"
                      value="indoor"
                      checked={formData.eventLocation === 'indoor'}
                      onChange={(e) => handleChange('eventLocation', e.target.value)}
                      className="w-4 h-4 text-stage-orange"
                    />
                    <span>Indoor</span>
                  </label>
                  <label className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="radio"
                      name="eventLocation"
                      value="outdoor"
                      checked={formData.eventLocation === 'outdoor'}
                      onChange={(e) => handleChange('eventLocation', e.target.value)}
                      className="w-4 h-4 text-stage-orange"
                    />
                    <span>Outdoor</span>
                  </label>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Band Requirements */}
          <Card>
            <CardHeader>
              <CardTitle>Band Requirements</CardTitle>
              <CardDescription>Specify your musical needs</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="numMusicians">Number of Musicians *</Label>
                  <div className="relative">
                    <Music2 className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="numMusicians"
                      type="number"
                      min="0"
                      value={formData.numMusicians}
                      onChange={(e) => handleChange('numMusicians', e.target.value)}
                      placeholder="4"
                      className={`pl-10 ${errors.numMusicians ? 'border-destructive' : ''}`}
                    />
                  </div>
                  {errors.numMusicians && <p className="text-sm text-destructive">{errors.numMusicians}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="numVocalists">Number of Vocalists *</Label>
                  <div className="relative">
                    <Users className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="numVocalists"
                      type="number"
                      min="0"
                      value={formData.numVocalists}
                      onChange={(e) => handleChange('numVocalists', e.target.value)}
                      placeholder="2"
                      className={`pl-10 ${errors.numVocalists ? 'border-destructive' : ''}`}
                    />
                  </div>
                  {errors.numVocalists && <p className="text-sm text-destructive">{errors.numVocalists}</p>}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="specialNote">Special Requests or Notes</Label>
                <Textarea
                  id="specialNote"
                  value={formData.specialNote}
                  onChange={(e) => handleChange('specialNote', e.target.value)}
                  placeholder="Any special songs, genres, or requirements..."
                  rows={4}
                />
              </div>
            </CardContent>
          </Card>

          {/* Amenities */}
          <Card>
            <CardHeader>
              <CardTitle>Amenities & Services</CardTitle>
              <CardDescription>What will you provide?</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between py-2">
                <div className="space-y-0.5">
                  <Label htmlFor="soundSetup">Sound Setup Required</Label>
                  <p className="text-sm text-muted-foreground">Will you need sound equipment?</p>
                </div>
                <Switch
                  id="soundSetup"
                  checked={formData.soundSetup}
                  onCheckedChange={(checked) => handleChange('soundSetup', checked)}
                />
              </div>

              <div className="flex items-center justify-between py-2">
                <div className="space-y-0.5">
                  <Label htmlFor="travelAllowances">Travel Allowances Provided</Label>
                  <p className="text-sm text-muted-foreground">Will you cover travel expenses?</p>
                </div>
                <Switch
                  id="travelAllowances"
                  checked={formData.travelAllowances}
                  onCheckedChange={(checked) => handleChange('travelAllowances', checked)}
                />
              </div>

              <div className="flex items-center justify-between py-2">
                <div className="space-y-0.5">
                  <Label htmlFor="lodging">Lodging Provided</Label>
                  <p className="text-sm text-muted-foreground">Will you provide accommodation?</p>
                </div>
                <Switch
                  id="lodging"
                  checked={formData.lodging}
                  onCheckedChange={(checked) => handleChange('lodging', checked)}
                />
              </div>

              <div className="flex items-center justify-between py-2">
                <div className="space-y-0.5">
                  <Label htmlFor="food">Food Provided</Label>
                  <p className="text-sm text-muted-foreground">Will you provide meals?</p>
                </div>
                <Switch
                  id="food"
                  checked={formData.food}
                  onCheckedChange={(checked) => handleChange('food', checked)}
                />
              </div>

              <div className="flex items-center justify-between py-2">
                <div className="space-y-0.5">
                  <Label htmlFor="drinksSnacks">Drinks & Snacks Provided</Label>
                  <p className="text-sm text-muted-foreground">Will you provide refreshments?</p>
                </div>
                <Switch
                  id="drinksSnacks"
                  checked={formData.drinksSnacks}
                  onCheckedChange={(checked) => handleChange('drinksSnacks', checked)}
                />
              </div>
            </CardContent>
          </Card>

          {/* Submit Button */}
          <div className="flex justify-end gap-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => navigate({ to: '/band/$bandId', params: { bandId } })}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isPending}
              className="bg-gradient-to-r from-stage-orange to-stage-red hover:from-stage-orange/90 hover:to-stage-red/90 text-white font-semibold px-8"
            >
              {isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Submitting...
                </>
              ) : (
                'Submit Booking Request'
              )}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
