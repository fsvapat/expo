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
    onTabPress?: (event: {
        nativeEvent: {
            index: number;
            label: string;
        };
    }) => void;
} & CommonViewModifierProps;
/**
 * Displays a native picker component. Depending on the variant it can be a segmented button, an inline picker, a list of choices or a radio button.
 */
export declare function FSBottomTabs(props: FSBottomTabsProps): import("react").JSX.Element;
//# sourceMappingURL=index.d.ts.map