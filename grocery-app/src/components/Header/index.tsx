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
import { InputField } from '../InputFiled';
import { Dropdown } from '../Dropdown';

// Themes
import { AppTheme } from '@/themes';

// Interface
import { ICategory } from '@/interfaces';

// Style
import { style } from './style';

type THeaderProps = {
  title: string;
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
  optionCategory,
  onChangeText,
  onSelect,
  onCategorySelect,
  onNavigate,
}: THeaderProps) => {
  const handleSearch = (value: string) => {
    onChangeText && onChangeText(value);
  };

  return (
    <View style={[style.wrapper, { height: isBrowse ? 226 : 170 }]}>
      <View style={style.subHeader}>
        <Text variant="heading" size="xl">
          {title}
        </Text>
        <View style={style.groupNav}>
          <TouchableOpacity style={style.navLink}>
            <WishListIcon />
          </TouchableOpacity>
          <TouchableOpacity
            style={style.navLink}
            onPress={() => onNavigate && onNavigate()}>
            <CartIcon />
          </TouchableOpacity>
        </View>
      </View>
      <View style={[style.feature, { gap: isBrowse ? 32 : 0 }]}>
        {isSearch && (
          <InputField
            variant="search"
            leftIcon={<SearchIcon color={AppTheme.textSecondary} />}
            placeHolder="Search Product"
            onChangeText={handleSearch}
          />
        )}

        {isBrowse && (
          <View style={style.groupDropdown}>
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
