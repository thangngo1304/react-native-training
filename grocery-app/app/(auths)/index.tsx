import { useRef, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import AppIntroSlider from 'react-native-app-intro-slider';
import { Link } from 'expo-router';

// Components
import { Button, SlideItem } from '@/components';

// Constants
import { slides } from '@/constants';

// Themes
import { AppTheme } from '@/themes';

const BoardingScreen = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const slideRef = useRef<AppIntroSlider>(null);
  const handleNext = () => {
    if (slideRef.current) {
      slideRef.current.goToSlide(currentIndex + 1);
      setCurrentIndex(currentIndex + 1);
    };
  };


  const handleRenderNextButton = () => {
    return (
      <Button variant="secondary" onPress={handleNext}>
        Next
      </Button>
    );
  };

  const handleRenderDoneButton = () => {
    return (
      <Link href="/login">Finish</Link>
    );
  };

  return (
    <View style={styles.container}>
      <AppIntroSlider
        ref={slideRef}
        data={slides}
        dotStyle={styles.dotStyle}
        activeDotStyle={styles.activeDot}
        renderItem={({ item }) => (
          <SlideItem image={item.image} title={item.title} />
        )}
        bottomButton
        onSlideChange={index => setCurrentIndex(index)}
        renderNextButton={handleRenderNextButton}
        renderDoneButton={handleRenderDoneButton}
      />
    </View>
  );
};

export default BoardingScreen;

const styles = StyleSheet.create({
  container: {
    backgroundColor: AppTheme.backgroundPrimary,
    height: '100%',
  },
  productList: {
    gap: 10,
    paddingTop: 30,
    paddingBottom: 56,
    paddingHorizontal: 20,
  },
  columnWrapper: {
    justifyContent: 'space-between',
    gap: 10,
  },
  textWarning: {
    color: AppTheme.textQuinary,
    textAlign: 'center',
  },
  dotStyle: {
    backgroundColor: AppTheme.backgroundBody,
    opacity: 0.6,
  },
  activeDot: {
    backgroundColor: AppTheme.backgroundBody,
  },
});
