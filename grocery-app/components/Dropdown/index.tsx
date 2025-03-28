import { memo, ReactNode, useCallback, useState } from 'react';
import { FlatList, Modal, TouchableOpacity, View } from 'react-native';

// Components
import Text from '../Text';

// Interfaces
import { ICategory } from '@/interfaces';

// Styles
import { styles } from './styles';
import { GestureResponderEvent } from '@shopify/react-native-performance';

export type DropdownProps = {
  defaultValue: string;
  options?: ICategory[];
  rightIcon?: ReactNode;
  isDisabled?: boolean;
  onSelect?: (value: string) => void;
};

const Dropdown = ({
  defaultValue,
  options = [],
  rightIcon,
  isDisabled,
  onSelect,
}: DropdownProps) => {
  const [selectedValue, setSelectedValue] = useState(defaultValue);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const handleSelect = useCallback(
    (value: string) => {
      return (event: GestureResponderEvent) => {
        onSelect && onSelect(value);
        setSelectedValue(value);
        setIsDropdownOpen(false);
      };
    },
    [onSelect],
  );

  const handlePress = (press: boolean) => {
    return (event: GestureResponderEvent) => {
      setIsDropdownOpen(press);
    };
  };

  const keyExtractor = (item: ICategory, index: number) => item.id.toString();

  const renderItem = useCallback(
    ({ item }: { item: ICategory }) => {
      return (
        <TouchableOpacity
          style={styles.dropdownItem}
          onPress={handleSelect(item.value)}>
          <Text variant="title" size="xs" style={styles.dropdownItemText}>
            {item.title}
          </Text>
        </TouchableOpacity>
      );
    },
    [handleSelect],
  );

  return (
    <View>
      <TouchableOpacity
        style={styles.dropdownButton}
        onPress={handlePress(true)}
        disabled={isDisabled}>
        {rightIcon && <View>{rightIcon}</View>}
        <Text size="xs" style={{ textTransform: 'capitalize' }}>
          {selectedValue === '' ? defaultValue : selectedValue}
        </Text>
      </TouchableOpacity>

      {/* Dropdown Modal */}
      <Modal visible={isDropdownOpen} transparent animationType="fade">
        <TouchableOpacity style={styles.overlay} onPress={handlePress(false)}>
          <View style={styles.dropdownList}>
            <FlatList
              data={options}
              keyExtractor={keyExtractor}
              renderItem={renderItem}
            />
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
};

export default memo(Dropdown);
