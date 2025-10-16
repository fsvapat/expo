import { requireNativeView } from 'expo';

import { createViewModifierEventListener } from '../modifiers/utils';
import { type CommonViewModifierProps } from '../types';

export type FSBottomTabsProps = {
  /**
   * An array of options to be displayed in the FSBottomTabs.
   */
  options: string[];
  /**
   * The index of the currently selected FSBottomTabs.
   */
  selectedIndex: number | null;
  /**
   * A label displayed on the FSBottomTabs when in `'menu'` variant inside a form section on iOS.
   */
  label?: string;
  /**
   * Callback function that is called when an FSBottomTabs is selected.
   */
  onTabPress?: (event: { nativeEvent: { index: number; label: string } }) => void;

} & CommonViewModifierProps;

const FSBottomTabsNativeView: React.ComponentType<FSBottomTabsProps> = requireNativeView(
  'ExpoUI',
  'FSBottomTabsView'
);

type NativeFSBottomTabsProps = FSBottomTabsProps;

function transformFSBottomTabsProps(props: FSBottomTabsProps): NativeFSBottomTabsProps {
  const { modifiers, ...restProps } = props;
  return {
    modifiers,
    ...(modifiers ? createViewModifierEventListener(modifiers) : undefined),
    ...restProps,
  };
}

/**
 * Displays a native picker component. Depending on the variant it can be a segmented button, an inline picker, a list of choices or a radio button.
 */
export function FSBottomTabs(props: FSBottomTabsProps) {
  return <FSBottomTabsNativeView {...transformFSBottomTabsProps(props)} />;
}
