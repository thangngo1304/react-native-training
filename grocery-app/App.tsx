import React, { useCallback, useEffect, useState } from 'react';
import {
  PerformanceProfiler,
  RenderPassReport,
} from '@shopify/react-native-performance';
import { DevSettings, StatusBar } from 'react-native';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import Toast from 'react-native-toast-message';

// Components
import { Navigation } from './src/navigation';
import { AppTheme } from '@/themes';

if (__DEV__) {
  const whyDidYouRender = require('@welldone-software/why-did-you-render');
  whyDidYouRender(React, {
    trackAllPureComponents: true,
  });
}

export const queryClient = new QueryClient({
  defaultOptions: {},
});

const App = () => {
  const [showStorybook, setShowStorybook] = useState(false);
  const handleGetReportPrepared = useCallback((report: RenderPassReport) => {
    console.log('Performance Report:', report);
  }, []);

  useEffect(() => {
    if (__DEV__) {
      // Reactotron
      require('./ReactotronConfig');

      // Toggle Storybook
      DevSettings.addMenuItem('Toggle Storybook', () => {
        setShowStorybook(prev => !prev);
      });
    }
  }, []);

  if (__DEV__ && showStorybook) {
    const StorybookUI = require('./.storybook').default;
    return <StorybookUI />;
  }

  return (
    <QueryClientProvider client={queryClient}>
      {__DEV__ ? (
        <PerformanceProfiler onReportPrepared={handleGetReportPrepared}>
          <StatusBar backgroundColor={AppTheme.backgroundBody} />
          <Navigation />
          <Toast />
        </PerformanceProfiler>
      ) : (
        <>
          <StatusBar backgroundColor={AppTheme.backgroundBody} />
          <Navigation />
          <Toast />
        </>
      )}
    </QueryClientProvider>
  );
};

App.whyDidYouRender = true;

export default App;
