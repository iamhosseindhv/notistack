import React, { forwardRef } from 'react';
import clsx from 'clsx';
import { SnackbarContentProps } from '../types';
import { breakpoints } from '../utils';
import { useStyles } from '../utils/styles';

const styles = {
    root: {
        display: 'flex',
        flexWrap: 'wrap',
        flexGrow: 1,
        [breakpoints.upSm]: {
            flexGrow: 'initial',
            minWidth: '288px',
        },
    },
};

const SnackbarContent = forwardRef<HTMLDivElement, SnackbarContentProps>(({ className, ...props }, ref) => {
    const classes = useStyles(styles);
    return <div ref={ref} className={clsx(classes.root, className)} {...props} />;
});

SnackbarContent.displayName = 'SnackbarContent';

export default SnackbarContent;
