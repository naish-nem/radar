/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useContext } from 'react';

type View = 'home' | 'chat' | 'audit' | 'brain';

interface NavigationContextValue {
  navigateToAccount: (accountSlug: string) => void;
  navigateToView: (view: View) => void;
}

const NavigationContext = createContext<NavigationContextValue>({
  navigateToAccount: () => {},
  navigateToView: () => {},
});

export const NavigationProvider = NavigationContext.Provider;

export const useNavigation = () => useContext(NavigationContext);

export const AccountLink: React.FC<{
  accountSlug: string;
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}> = ({ accountSlug, children, className, style }) => {
  const { navigateToAccount } = useNavigation();

  return (
    <span
      className={`account-link ${className || ''}`}
      style={style}
      onClick={(e) => {
        e.stopPropagation();
        navigateToAccount(accountSlug);
      }}
      role="link"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter') {
          navigateToAccount(accountSlug);
        }
      }}
    >
      {children}
    </span>
  );
};
