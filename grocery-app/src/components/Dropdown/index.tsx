import {
  FlatList,
  Modal,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import Text from '../Text';
import { ReactNode, useState } from 'react';
import { AppTheme } from '@/themes';
import { ICategory } from '@/interfaces';
import { styles } from './styles';

type TDropdownProps = {
  defaultValue: string;
  options?: ICategory[];
  rightIcon?: ReactNode;
  isDisabled?: boolean;
  onSelect?: (value: string) => void;
};

export const Dropdown = ({
  defaultValue,
  options = [],
  rightIcon,
  isDisabled,
  onSelect,
}: TDropdownProps) => {
  const [selectedValue, setSelectedValue] = useState(defaultValue);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const handleSelect = (value: string) => {
    onSelect && onSelect(value);
    setSelectedValue(value);
    setIsDropdownOpen(false);
  };

  return (
    <View>
      <TouchableOpacity
        style={styles.dropdownButton}
        onPress={() => setIsDropdownOpen(true)}
        disabled={isDisabled}>
        {rightIcon && <View>{rightIcon}</View>}
        <Text size="xs" style={{ textTransform: 'capitalize' }}>
          {selectedValue === '' ? defaultValue : selectedValue}
        </Text>
      </TouchableOpacity>

      {/* Dropdown Modal */}
      <Modal visible={isDropdownOpen} transparent animationType="fade">
        <TouchableOpacity
          style={styles.overlay}
          onPress={() => setIsDropdownOpen(false)}>
          <View style={styles.dropdownList}>
            <FlatList
              data={options}
              keyExtractor={(item, index) => index.toString()}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.dropdownItem}
                  onPress={() => handleSelect(item.value)}>
                  <Text
                    variant="title"
                    size="xs"
                    style={styles.dropdownItemText}>
                    {item.title}
                  </Text>
                </TouchableOpacity>
              )}
            />
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
};
