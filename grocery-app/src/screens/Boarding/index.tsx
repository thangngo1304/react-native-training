import { View } from 'react-native';
import { Button, SlideItem } from '@/components';
import { styles } from './styles';
import AppIntroSlider from 'react-native-app-intro-slider';
import { SCREENS, slides } from '@/constants';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import { AuthParamList } from '@/interfaces';
import { useRef, useState } from 'react';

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
        renderNextButton={() => (
          <Button variant="secondary" onPress={handleNext}>
            Next
          </Button>
        )}
        renderDoneButton={() => (
          <Button variant="secondary" onPress={handleDone}>
            Finish
          </Button>
        )}
      />
    </View>
  );
};
