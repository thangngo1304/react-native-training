import { StyleSheet, TouchableOpacity, View } from 'react-native';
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
import { memo } from 'react';
import { AppTheme, colors } from '@/themes';
import { Dropdown } from '../Dropdown';
import { ICategory } from '@/interfaces';

type THeaderProps = {
  title: string;
  optionSort?: ICategory[];
  optionCategory?: ICategory[];
  isBrowse?: boolean;
  onChangeText: (value: string) => void;
  onSelect?: (value: string) => void;
  onCategorySelect?: (value: string) => void;
};

const HeaderComponent = ({
  title,
  isBrowse,
  optionSort,
  optionCategory,
  onChangeText,
  onSelect,
  onCategorySelect,
}: THeaderProps) => {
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
          <TouchableOpacity style={style.navLink}>
            <CartIcon />
          </TouchableOpacity>
        </View>
      </View>
      <View style={[style.feature, { gap: isBrowse ? 32 : 0 }]}>
        <InputField
          variant="search"
          leftIcon={<SearchIcon color={AppTheme.textSecondary} />}
          placeHolder="Search Product"
          onChangeText={onChangeText}
        />

        {isBrowse && (
          <View style={style.groupDropdown}>
            <Dropdown
              defaultValue="Sort by"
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

const style = StyleSheet.create({
  wrapper: {
    backgroundColor: AppTheme.backgroundBody,
    paddingHorizontal: 16,
    paddingVertical: 52,
  },
  subHeader: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 23,
  },
  groupNav: {
    display: 'flex',
    flexDirection: 'row',
    gap: 19,
  },
  navLink: {
    width: 24,
    height: 24,
  },
  groupDropdown: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  feature: {
    width: '100%',
  },
});
