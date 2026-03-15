import React from 'react';
import { Box, Typography, Container, Stack } from '@mui/material';
import { Head } from '@inertiajs/react';

const AppLayout = ({ children }) => {
    return (
        <Box sx={{
            minHeight: '100vh',
            bgcolor: 'background.default',
            display: 'flex',
            flexDirection: 'column',
            width: '100%',
            overflowX: 'hidden'
        }}>
            <Head>
                <title>DONT BE RUDE / V1.0</title>
            </Head>

            {/* Primary Navigation / Header */}
            <Box component="header" sx={{
                borderBottom: '3px solid',
                borderColor: 'common.black',
                py: { xs: 2, sm: 4 },
                position: 'sticky',
                top: 0,
                bgcolor: 'background.paper',
                zIndex: 1100
            }}>
                <Container maxWidth="xl">
                    <Stack
                        direction={{ xs: 'column', sm: 'row' }}
                        justifyContent="space-between"
                        alignItems={{ xs: 'flex-start', sm: 'center' }}
                        spacing={1}
                    >
                        <Typography variant="h5" sx={{
                            fontWeight: 900,
                            textTransform: 'uppercase',
                            letterSpacing: '-0.04em',
                            fontSize: { xs: '1.25rem', sm: '1.75rem' }
                        }}>
                            DONT BE RUDE
                        </Typography>
                        <Stack direction="row" spacing={{ xs: 1.5, sm: 3 }} alignItems="center">
                            <Box sx={{ px: 1, py: 0.5, bgcolor: 'secondary.main', color: 'common.white' }}>
                                <Typography variant="caption" sx={{ fontWeight: 900, fontSize: '0.65rem' }}>V1.0</Typography>
                            </Box>
                            <Typography variant="overline" sx={{ fontWeight: 900, opacity: 0.4, fontSize: '0.65rem' }}>ZÜRICH_CH</Typography>
                        </Stack>
                    </Stack>
                </Container>
            </Box>

            {/* Main Content */}
            <Box component="main" sx={{ flexGrow: 1, width: '100%' }}>
                {children}
            </Box>

            {/* Footer */}
            <Box component="footer" sx={{
                borderTop: '2px solid',
                borderColor: 'common.black',
                py: { xs: 4, sm: 6 },
                mt: 'auto',
                bgcolor: 'common.black',
                color: 'common.white'
            }}>
                <Container maxWidth="xl">
                    <Stack
                        direction={{ xs: 'column', sm: 'row' }}
                        justifyContent="space-between"
                        alignItems={{ xs: 'flex-start', sm: 'baseline' }}
                        spacing={2}
                    >
                        <Typography variant="caption" sx={{ fontWeight: 900, letterSpacing: '0.15em', fontSize: '0.65rem' }}>
                            © 2026 INTERNAL TRAINING TOOL.
                        </Typography>
                        <Typography variant="caption" sx={{ fontWeight: 500, opacity: 0.6, fontSize: '0.6rem' }}>
                            AUTHORIZED_USAGE_ONLY // SECURE_STREAM_V4
                        </Typography>
                    </Stack>
                </Container>
            </Box>
        </Box>
    );
};

export default AppLayout;
