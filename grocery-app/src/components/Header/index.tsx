import { StyleSheet, TouchableOpacity, View } from 'react-native';
import Text from '../Text';
import { CartIcon, HomeIcon, SearchIcon, WishListIcon } from '../icons';
import { InputField } from '../InputFiled';
import { memo } from 'react';
import { AppTheme, colors } from '@/themes';

type THeaderProps = {
  title: string;
};

const HeaderComponent = ({ title }: THeaderProps) => {
  return (
    <View style={style.wrapper}>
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
      <View>
        <InputField
          variant="search"
          leftIcon={<SearchIcon color={AppTheme.textSecondary} />}
          placeHolder="Search Product"
          onChangeText={() => { }}
        />
      </View>
    </View>
  );
};

export default memo(HeaderComponent);

const style = StyleSheet.create({
  wrapper: {
    backgroundColor: AppTheme.backgroundBody,
    height: 170,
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
});
