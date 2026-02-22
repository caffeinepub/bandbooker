import { useQuery } from '@tanstack/react-query';
import { useActor } from './useActor';
import { Band, BookingRequest } from '../backend';

export function useGetAllBands() {
  const { actor, isFetching } = useActor();

  return useQuery<Band[]>({
    queryKey: ['bands'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllBands();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetBand(id: string) {
  const { actor, isFetching } = useActor();

  return useQuery<Band>({
    queryKey: ['band', id],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getBand(id);
    },
    enabled: !!actor && !isFetching && !!id,
  });
}

export function useGetAllBookings() {
  const { actor, isFetching } = useActor();

  return useQuery<BookingRequest[]>({
    queryKey: ['bookings'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllBookings();
    },
    enabled: !!actor && !isFetching,
  });
}
