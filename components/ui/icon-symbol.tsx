// Fallback for using MaterialIcons on Android and web.

import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { SymbolViewProps, SymbolWeight } from 'expo-symbols';
import { ComponentProps } from 'react';
import { OpaqueColorValue, type StyleProp, type TextStyle } from 'react-native';

type IconMapping = Record<string, ComponentProps<typeof MaterialIcons>['name']>;
type IconSymbolName = keyof typeof MAPPING;

/**
 * SF Symbols → Material Icons mappings.
 * See https://icons.expo.fyi for available Material icon names.
 */
const MAPPING: IconMapping = {
  // Navigation tabs
  'house.fill': 'home',
  'lock.fill': 'lock',
  'clock.fill': 'access-time',
  'person.2.fill': 'people',

  // General
  'paperplane.fill': 'send',
  'chevron.left.forwardslash.chevron.right': 'code',
  'chevron.right': 'chevron-right',
  'plus': 'add',
  'trash': 'delete',
  'pencil': 'edit',
  'magnifyingglass': 'search',
  'bell.fill': 'notifications',
  'shield.fill': 'security',
  'doc.fill': 'description',
  'photo.fill': 'photo',
  'creditcard.fill': 'credit-card',
  'note.text': 'note',
};

/**
 * An icon component that uses native SF Symbols on iOS, and Material Icons on Android and web.
 */
export function IconSymbol({
  name,
  size = 24,
  color,
  style,
}: {
  name: string;
  size?: number;
  color: string | OpaqueColorValue;
  style?: StyleProp<TextStyle>;
  weight?: SymbolWeight;
}) {
  const iconName = MAPPING[name] ?? 'help-outline';
  return <MaterialIcons color={color} size={size} name={iconName} style={style} />;
}
