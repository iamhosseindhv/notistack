import React from 'react';
import { createRoot, Root } from 'react-dom/client';
import { act } from 'react-dom/test-utils';
import { closeSnackbar, enqueueSnackbar, SnackbarProvider } from '../src';

describe('closeSnackbar', () => {
    let root: Root;
    const provider = React.createRef<SnackbarProvider>();

    beforeEach(() => {
        Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true });
        root = createRoot(document.createElement('div'));
        act(() => {
            root.render(<SnackbarProvider ref={provider} autoHideDuration={null} maxSnack={1} />);
        });
        act(() => {
            enqueueSnackbar('Visible', { key: 'visible' });
            enqueueSnackbar('Queued first', { key: 0 });
            enqueueSnackbar('Queued second', { key: 'next' });
        });
    });

    afterEach(() => {
        act(() => root.unmount());
    });

    it('clears the queue when closing all snackbars', () => {
        expect(provider.current?.state.queue.map(({ id }) => id)).toEqual([0, 'next']);

        act(() => closeSnackbar());

        expect(provider.current?.state.queue).toHaveLength(0);
    });

    it('keeps other queued snackbars when closing by key', () => {
        act(() => closeSnackbar(0));

        expect(provider.current?.state.queue.map(({ id }) => id)).toEqual(['next']);
    });
});
