import { FC } from 'react';
import { LogoLido } from 'shared/components/logos/logos';
import NoSSRWrapper from 'shared/components/no-ssr-wrapper';

import { Navigation } from './components/navigation/navigation';
import { HeaderStyle, HeaderActionsStyle } from './styles';
import HeaderWallet from './components/header-wallet';

export const Header: FC = () => (
  <HeaderStyle size="full" forwardedAs="header">
    <NoSSRWrapper>
      <LogoLido />
    </NoSSRWrapper>
    <Navigation />
    <HeaderActionsStyle>
      <HeaderWallet />
    </HeaderActionsStyle>
  </HeaderStyle>
);
