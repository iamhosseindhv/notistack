import React from 'react';
import { css, CSSAttribute } from 'goober';
import type { MakeStyles } from '../types';

export function defaultMakeStyles<S extends { [key: string]: CSSAttribute }>(
    styles: S
): { [key in keyof S]: string } {
    return Object.entries(styles).reduce(
        (acc, [key, value]) => ({
            ...acc,
            [key]: css(value),
        }),
        {} as { [key in keyof S]: string }
    );
}

export const MakeStylesContext = React.createContext<MakeStyles>(defaultMakeStyles);

export function useStyles<S extends { [key: string]: CSSAttribute }>(styles: S): { [key in keyof S]: string } {
    const makeStyles = React.useContext(MakeStylesContext);
    return React.useMemo(() => makeStyles(styles), [makeStyles, styles]);
}

export const ComponentClasses = {
    SnackbarContainer: 'notistack-SnackbarContainer',
    Snackbar: 'notistack-Snackbar',
    CollapseWrapper: 'notistack-CollapseWrapper',
    MuiContent: 'notistack-MuiContent',
    MuiContentVariant: (variant: string) => `notistack-MuiContent-${variant}`,
};
