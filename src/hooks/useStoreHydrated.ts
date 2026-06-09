import { useEffect, useState } from 'react';
import { useMaumStore } from '../store/useMaumStore';

export const useStoreHydrated = () => {
  const [hydrated, setHydrated] = useState(useMaumStore.persist.hasHydrated());

  useEffect(() => {
    const unsub = useMaumStore.persist.onFinishHydration(() => setHydrated(true));
    setHydrated(useMaumStore.persist.hasHydrated());
    return unsub;
  }, []);

  return hydrated;
};
