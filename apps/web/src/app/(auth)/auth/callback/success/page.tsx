'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState, useTransition } from 'react';
import { AuthPending } from '@/app/(auth)/_components/AuthPending/AuthPending';
import { consumeSocialAuthReturn } from '@/lib/socialAuthReturn';

const SocialLoginSuccessPage = () => {
  const router = useRouter();
  const redirected = useRef(false);
  const [destination, setDestination] = useState('/home');
  const [, startRedirect] = useTransition();

  useEffect(() => {
    if (redirected.current) {
      return;
    }
    redirected.current = true;
    const returnPath = consumeSocialAuthReturn();
    setDestination(returnPath);
    startRedirect(() => {
      router.refresh();
      router.replace(returnPath);
    });
  }, [router]);

  return <AuthPending complete destination={destination} />;
};

export default SocialLoginSuccessPage;
