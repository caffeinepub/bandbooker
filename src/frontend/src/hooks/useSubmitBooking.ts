import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import { BookingRequest } from '../backend';

export function useSubmitBooking() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (request: BookingRequest) => {
      if (!actor) throw new Error('Actor not available');
      return actor.addBookingRequest(request);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['bookings'] });
    },
  });
}
