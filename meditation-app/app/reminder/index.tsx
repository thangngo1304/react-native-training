import { router } from 'expo-router';
import { useState } from 'react';
import { View, TouchableOpacity } from 'react-native';
import WheelPickerExpo from 'react-native-wheel-picker-expo';

// Components
import { Button, Text } from '@/components';

// Constants
import { NOTIFICATION_ACTION_KEYS, ROUTES } from '@/constants';

// Utils
import {
  checkAndRequestNotificationPermission,
  scheduleNotification,
} from '@/utils';

const days = ['SU', 'M', 'T', 'W', 'TH', 'F', 'S'];
const hours = Array.from({ length: 12 }, (_, i) => (i + 1).toString());
const minutes = Array.from({ length: 60 }, (_, i) =>
  i.toString().padStart(2, '0'),
);
const meridiem = ['AM', 'PM'];

const ReminderScreen = () => {
  const [selectedHour, setSelectedHour] = useState('11');
  const [selectedMinute, setSelectedMinute] = useState('30');
  const [selectedMeridiem, setSelectedMeridiem] = useState('AM');
  const [selectedDays, setSelectedDays] = useState(['SU', 'M', 'T', 'W', 'S']);

  const backgroundColor = '#F5F5F9';

  const toggleDay = (day: string) => {
    setSelectedDays((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day],
    );
  };

  const handleNavigate = () => {
    router.replace(ROUTES.HOME);
  };

  const HandleSaveReminder = async () => {
    await checkAndRequestNotificationPermission();

    let hour = parseInt(selectedHour);
    const minute = parseInt(selectedMinute);
    if (selectedMeridiem === 'PM' && hour !== 12) hour += 12;
    if (selectedMeridiem === 'AM' && hour === 12) hour = 0;

    const dayMap: { [key: string]: number } = {
      SU: 1,
      M: 2,
      T: 3,
      W: 4,
      TH: 5,
      F: 6,
      S: 7,
    };

    for (const day of selectedDays) {
      const weekday = dayMap[day];
      if (!weekday) continue;

      await scheduleNotification(
        `⏰ Meditation Reminder`,
        `It's time to meditate!`,
        NOTIFICATION_ACTION_KEYS.HANDLE_DEEPLINKING,
        weekday,
        hour,
        minute,
        { url: ROUTES.HOME },
      );
    }

    router.push(ROUTES.HOME);
  };

  return (
    <View className="flex-1 bg-quaternary-color dark:bg-purple-50 px-6 pt-20">
      {/* TIME SECTION */}
      <Text className="mb-4 pr-40 sm" variant="title">
        What time would you like to meditate?
      </Text>
      <Text className="mb-7 pr-20" variant="normal">
        Any time you can choose but we recommend first thing in the morning.
      </Text>

      <View className="flex-row justify-between bg-gray-200 rounded-2xl py-4 px-2 mb-10">
        <WheelPickerExpo
          height={150}
          width={120}
          backgroundColor={backgroundColor}
          initialSelectedIndex={hours.indexOf(selectedHour)}
          items={hours.map((label) => ({ label, value: label }))}
          onChange={({ item }) => setSelectedHour(item.value)}
        />
        <WheelPickerExpo
          height={150}
          width={120}
          backgroundColor={backgroundColor}
          initialSelectedIndex={minutes.indexOf(selectedMinute)}
          items={minutes.map((label) => ({ label, value: label }))}
          onChange={({ item }) => setSelectedMinute(item.value)}
        />
        <WheelPickerExpo
          height={150}
          width={120}
          backgroundColor={backgroundColor}
          initialSelectedIndex={meridiem.indexOf(selectedMeridiem)}
          items={meridiem.map((label) => ({ label, value: label }))}
          onChange={({ item }) => setSelectedMeridiem(item.value)}
        />
      </View>

      {/* DAY SECTION */}
      <Text className="mb-4 pr-40" variant="title">
        Which day would you like to meditate?
      </Text>
      <Text className="mb-7 pr-24" variant="normal">
        Everyday is best, but we recommend picking at least five.
      </Text>

      <View className="flex-row justify-between mb-16">
        {days.map((day) => {
          const selected = selectedDays.includes(day);
          return (
            <TouchableOpacity
              key={day}
              className={`w-10 h-10 rounded-full items-center justify-center ${selected
                  ? 'bg-primary-color'
                  : 'border border-secondary-color bg-transparent'
                }`}
              onPress={() => toggleDay(day)}
            >
              <Text
                className={`${selected ? 'text-white' : 'text-gray-500'} !font-medium`}
                variant="normal"
              >
                {day}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
      <View className="justify-center items-center">
        <Button
          className="mb-5"
          buttonVariant="primary"
          textVariant="primary"
          onPress={HandleSaveReminder}
        >
          save
        </Button>
        <TouchableOpacity onPress={handleNavigate}>
          <Text className="text-primary-color dark:text-gray-250 font-medium text-sm uppercase">
            no thanks
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

export default ReminderScreen;
