import React from 'react';
import {
    Box,
    Typography,
    Button,
    Modal,
    IconButton,
    Divider,
    Stack,
    Grid
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';

const PersonaCard = ({ persona }) => (
    <Box
        sx={{
            p: { xs: 3, sm: 4 },
            border: '2px solid',
            borderColor: 'divider',
            bgcolor: 'background.paper',
            transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
            '&:hover': {
                borderColor: 'swiss.red',
                transform: { xs: 'none', sm: 'translateX(8px)' },
                boxShadow: (theme) => ({
                    xs: 'none',
                    sm: `-8px 0 0 ${theme.palette.swiss.red}`
                })
            }
        }}
    >
        <Stack
            direction={{ xs: 'column', md: 'row' }}
            justifyContent="space-between"
            alignItems={{ xs: 'flex-start', md: 'center' }}
            spacing={{ xs: 3, md: 4 }}
        >
            <Box sx={{ flexGrow: 1 }}>
                <Typography variant="h4" sx={{ mb: 1.5, fontSize: { xs: '1.25rem', sm: '1.5rem' } }}>
                    {persona.name}
                </Typography>
                <Stack direction="row" spacing={1} mb={2.5} flexWrap="wrap" useFlexGap>
                    {persona.profile.traits.map(trait => (
                        <Box
                            key={trait}
                            sx={{
                                px: 1.25,
                                py: 0.5,
                                bgcolor: 'common.black',
                                color: 'common.white',
                                fontSize: '0.6rem',
                                fontWeight: 900,
                                textTransform: 'uppercase',
                                letterSpacing: '0.1em'
                            }}
                        >
                            {trait}
                        </Box>
                    ))}
                </Stack>
                <Typography variant="body1" sx={{ maxWidth: '500px', opacity: 0.8 }}>
                    {persona.profile.communication_style}
                </Typography>
            </Box>

            <Box sx={{ width: { xs: '100%', md: 'auto' } }}>
                <Button
                    variant="contained"
                    disabled
                    fullWidth
                    sx={{ px: 6, py: 2, whiteSpace: 'nowrap' }}
                >
                    Begin Session
                </Button>
            </Box>
        </Stack>
    </Box>
);

const PersonaModal = ({ open, scenario, onClose }) => {
    if (!scenario) return null;

    return (
        <Modal
            open={open}
            onClose={onClose}
            aria-labelledby="persona-modal-title"
            sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backdropFilter: 'blur(4px)',
                bgcolor: 'rgba(0,0,0,0.2)',
                p: { xs: 1, sm: 2 } // Small padding around modal on tiny screens
            }}
        >
            <Box sx={{
                width: { xs: '100%', sm: '900px' },
                bgcolor: 'background.paper',
                p: 0,
                position: 'relative',
                maxHeight: '94vh',
                overflowY: 'auto',
                border: '3px solid',
                borderColor: 'common.black',
                // Responsive shadow
                boxShadow: (theme) => ({
                    xs: '8px 8px 0 rgba(0,0,0,0.2)',
                    sm: '24px 24px 0 rgba(0,0,0,0.2)'
                })
            }}>
                <Box sx={{ p: { xs: 3, sm: 6 }, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <Box>
                        <Typography variant="overline" color="secondary" sx={{ display: 'block', mb: 1 }}>
                            Conflict Parameter Selection
                        </Typography>
                        <Typography
                            id="persona-modal-title"
                            variant="h2"
                            sx={{
                                fontSize: { xs: '1.75rem', sm: '2.5rem', md: '4rem' },
                                lineHeight: 1
                            }}
                        >
                            {scenario.title}
                        </Typography>
                    </Box>
                    <IconButton onClick={onClose} color="inherit" aria-label="close" sx={{ mt: -1, p: 0.5 }}>
                        <CloseIcon sx={{ fontSize: { xs: '2rem', sm: '3rem' } }} />
                    </IconButton>
                </Box>

                <Divider />

                <Box sx={{ p: { xs: 3, sm: 6 } }}>
                    <Stack spacing={{ xs: 2, sm: 3 }}>
                        {scenario.personas.map((persona) => (
                            <PersonaCard key={persona.id} persona={persona} />
                        ))}
                    </Stack>
                </Box>
            </Box>
        </Modal>
    );
};

export default React.memo(PersonaModal);
