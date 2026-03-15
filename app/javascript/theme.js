import { createTheme } from '@mui/material/styles';

const swissTheme = createTheme({
    palette: {
        mode: 'light',
        primary: {
            main: '#000000',
        },
        secondary: {
            main: '#D81E05',
        },
        background: {
            default: '#F5F5F7',
            paper: '#FFFFFF',
        },
        text: {
            primary: '#000000',
            secondary: '#6E6E73',
        },
        divider: '#000000',
        swiss: {
            red: '#D81E05',
            black: '#000000',
            cream: '#F5F5F7',
            border: '#000000',
        }
    },
    typography: {
        fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        h1: {
            fontWeight: 900,
            fontSize: '6.5rem',
            letterSpacing: '-0.06em',
            lineHeight: 0.85,
            textTransform: 'uppercase',
            // Responsive h1
            '@media (max-width:900px)': { fontSize: '4.5rem' },
            '@media (max-width:600px)': { fontSize: '3rem' },
            '@media (max-width:320px)': { fontSize: '2.5rem' },
        },
        h2: {
            fontWeight: 800,
            fontSize: '4rem',
            letterSpacing: '-0.05em',
            lineHeight: 0.9,
            textTransform: 'uppercase',
            '@media (max-width:600px)': { fontSize: '2.5rem' },
            '@media (max-width:320px)': { fontSize: '2rem' },
        },
        h3: {
            fontWeight: 800,
            fontSize: '2.5rem',
            letterSpacing: '-0.04em',
            lineHeight: 1,
            textTransform: 'uppercase',
            '@media (max-width:600px)': { fontSize: '1.75rem' },
        },
        h4: {
            fontWeight: 700,
            fontSize: '1.5rem',
            letterSpacing: '-0.02em',
            textTransform: 'uppercase',
            '@media (max-width:320px)': { fontSize: '1.25rem' },
        },
        body1: {
            fontSize: '1.125rem',
            lineHeight: 1.4,
            fontWeight: 500,
            letterSpacing: '-0.01em',
            '@media (max-width:600px)': { fontSize: '1rem' },
        },
        overline: {
            fontWeight: 900,
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            fontSize: '0.75rem',
            '@media (max-width:320px)': { fontSize: '0.65rem' },
        },
        button: {
            fontWeight: 900,
            textTransform: 'uppercase',
            letterSpacing: '0.1em',
            fontSize: '0.875rem'
        },
    },
    shape: {
        borderRadius: 0,
    },
    components: {
        MuiCssBaseline: {
            styleOverrides: (theme) => ({
                body: {
                    backgroundColor: theme.palette.background.default,
                    color: theme.palette.text.primary,
                    textRendering: 'optimizeLegibility',
                    '-webkit-font-smoothing': 'antialiased',
                    overflowX: 'hidden', // Prevent horizontal scroll on tiny screens
                },
            }),
        },
        MuiContainer: {
            styleOverrides: {
                root: {
                    paddingLeft: '16px',
                    paddingRight: '16px',
                    '@media (min-width:600px)': {
                        paddingLeft: '24px',
                        paddingRight: '24px',
                    },
                },
            },
        },
        MuiButton: {
            defaultProps: {
                disableElevation: true,
                disableRipple: true,
            },
            styleOverrides: {
                root: ({ theme }) => ({
                    padding: theme.spacing(2, 3), // Reduced padding for smaller screens
                    border: `2px solid ${theme.palette.swiss.border}`,
                    transition: 'all 0.15s cubic-bezier(0.4, 0, 0.2, 1)',
                    position: 'relative',
                    width: '100%', // Default to full width on small screens
                    [theme.breakpoints.up('sm')]: {
                        width: 'auto',
                    },
                    '&:hover': {
                        backgroundColor: theme.palette.primary.main,
                        color: theme.palette.common.white,
                        transform: 'translateY(-2px)',
                        boxShadow: `0 4px 0 ${theme.palette.primary.main}`,
                    },
                    '&.Mui-disabled': {
                        borderColor: '#D2D2D7',
                        color: '#D2D2D7',
                    },
                }),
                contained: ({ theme }) => ({
                    backgroundColor: theme.palette.primary.main,
                    color: theme.palette.common.white,
                    '&:hover': {
                        backgroundColor: theme.palette.secondary.main,
                        borderColor: theme.palette.secondary.main,
                    },
                }),
            },
        },
        MuiCard: {
            styleOverrides: {
                root: ({ theme }) => ({
                    boxShadow: 'none',
                    border: `2px solid ${theme.palette.swiss.border}`,
                    backgroundColor: theme.palette.common.white,
                }),
            },
        },
        MuiDivider: {
            styleOverrides: {
                root: ({ theme }) => ({
                    borderColor: theme.palette.swiss.border,
                    borderBottomWidth: '2px',
                    opacity: 1,
                }),
            },
        },
    },
});

export default swissTheme;
