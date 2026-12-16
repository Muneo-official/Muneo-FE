'use client';

import { useRouter } from 'next/navigation';
import { getCurrentReturnPath, getSignupHref } from '@/lib/authRedirect';
import { useLoginForm } from '../../_hooks/useLoginForm';
import { LoginModal } from '../LoginModal';

interface LoginSectionProps {
  onLogoClick?: () => void;
  onClose?: () => void;
  onForgotPassword?: () => void;
  onSignUp?: () => void;
}

export const LoginSection = ({ onLogoClick, onClose, onForgotPassword, onSignUp }: LoginSectionProps) => {
  const router = useRouter();
  const { register, errors, isLoading, isRedirecting, destination, isKakaoLoading, onSubmit, handleKakaoLogin } =
    useLoginForm();

  return (
    <LoginModal
      register={register}
      errors={errors}
      isLoading={isLoading}
      isRedirecting={isRedirecting}
      destination={destination}
      isKakaoLoading={isKakaoLoading}
      onSubmit={onSubmit}
      onLogoClick={onLogoClick}
      onClose={onClose}
      onKakaoLogin={handleKakaoLogin}
      onForgotPassword={onForgotPassword}
      onSignUp={onSignUp ?? (() => router.push(getSignupHref(getCurrentReturnPath())))}
    />
  );
};
