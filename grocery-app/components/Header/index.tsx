import { TouchableOpacity, View } from 'react-native';
import { memo } from 'react';

// Components
import Text from '../Text';
import {
  CartIcon,
  CategoryIcon,
  MapIcon,
  SearchIcon,
  SortIcon,
  WishListIcon,
} from '../icons';
import InputField from '../InputField';
import Dropdown from '../Dropdown';

// Themes
import { AppTheme } from '@/themes';

// Interface
import { ICategory } from '@/interfaces';

// Style
import { styles } from './styles';

export type HeaderProps = {
  title: string;
  totalQuantity: number;
  optionSort?: ICategory[];
  optionCategory?: ICategory[];
  isBrowse?: boolean;
  isSearch?: boolean;
  onChangeText?: (value: string) => void;
  onSelect?: (value: string) => void;
  onCategorySelect?: (value: string) => void;
  onNavigate?: () => void;
};

const HeaderComponent = ({
  title,
  isBrowse,
  isSearch,
  optionSort,
  totalQuantity,
  optionCategory,
  onChangeText,
  onSelect,
  onCategorySelect,
  onNavigate,
}: HeaderProps) => {
  const handleSearch = (value: string) => {
    onChangeText && onChangeText(value);
  };

  const handleNavigation = () => {
    onNavigate && onNavigate();
  };

  return (
    <View style={[styles.wrapper, { height: isBrowse ? 226 : 170 }]}>
      <View style={styles.subHeader}>
        <Text variant="heading" size="xl">
          {title}
        </Text>
        <View style={styles.groupNav}>
          <TouchableOpacity style={styles.navLink}>
            <WishListIcon />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.navLink}
            testID="cart-button"
            onPress={handleNavigation}>
            <View style={styles.totalQuantity}>
              <Text size="xs" color={AppTheme.textPrimary}>
                {totalQuantity}
              </Text>
            </View>
            <CartIcon />
          </TouchableOpacity>
        </View>
      </View>
      <View style={[styles.feature, { gap: isBrowse ? 32 : 0 }]}>
        {isSearch && (
          <InputField
            variant="search"
            leftIcon={<SearchIcon color={AppTheme.textSecondary} />}
            placeHolder="Search Product"
            onChangeText={handleSearch}
          />
        )}

        {isBrowse && (
          <View style={styles.groupDropdown}>
            <Dropdown
              defaultValue="Sort by price"
              options={optionSort}
              onSelect={onSelect}
              rightIcon={<SortIcon />}
            />
            <Dropdown
              defaultValue="location"
              isDisabled
              rightIcon={<MapIcon />}
            />
            <Dropdown
              defaultValue="Category"
              options={optionCategory}
              onSelect={onCategorySelect}
              rightIcon={<CategoryIcon />}
            />
          </View>
        )}
      </View>
    </View>
  );
};

export default memo(HeaderComponent);
