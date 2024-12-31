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

type TDropdownProps = {
  defaultValue: string;
  rightIcon?: ReactNode;
};

export const Dropdown = ({ defaultValue, rightIcon }: TDropdownProps) => {
  const [selectedValue, setSelectedValue] = useState(defaultValue);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const options = ['Option 1', 'Option 2', 'Option 3', 'Option 4'];

  const handleSelect = (value: string) => {
    setSelectedValue(value);
    setIsDropdownOpen(false);
  };

  return (
    <View>
      <TouchableOpacity
        style={styles.dropdownButton}
        onPress={() => setIsDropdownOpen(true)}>
        {rightIcon && <View>{rightIcon}</View>}
        <Text>{selectedValue}</Text>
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
                  onPress={() => handleSelect(item)}>
                  <Text style={styles.dropdownItemText}>{item}</Text>
                </TouchableOpacity>
              )}
            />
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  dropdownButton: {
    paddingHorizontal: 20,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: AppTheme.borderPrimary,
    borderRadius: 23,
  },
  dropdownButtonText: {
    fontSize: 16,
    color: '#333',
  },
  overlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  dropdownList: {
    backgroundColor: AppTheme.backgroundPrimary,
    borderRadius: 8,
    width: '80%',
    maxHeight: 200,
    padding: 10,
    elevation: 5,
  },
  dropdownItem: {
    padding: 15,
  },
  dropdownItemText: {
    fontSize: 16,
    color: AppTheme.textQuinary,
  },
});
