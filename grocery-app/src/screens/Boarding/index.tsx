import { useRef, useState } from 'react';
import { View } from 'react-native';
import AppIntroSlider from 'react-native-app-intro-slider';
import { NavigationProp, useNavigation } from '@react-navigation/native';

// Components
import { Button, SlideItem } from '@/components';

// Constants
import { SCREENS, slides } from '@/constants';

// Interfaces
import { AuthParamList } from '@/interfaces';

// Styles
import { styles } from './styles';

export const BoardingScreen = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const { navigate } =
    useNavigation<NavigationProp<AuthParamList, typeof SCREENS.BOARDING>>();

  const slideRef = useRef<AppIntroSlider>(null);

  const handleNext = () => {
    if (slideRef.current) {
      slideRef.current.goToSlide(currentIndex + 1);
      setCurrentIndex(currentIndex + 1);
    }
  };

  const handleDone = () => {
    navigate(SCREENS.LOGIN);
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
      <Button variant="secondary" onPress={handleDone}>
        Finish
      </Button>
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
