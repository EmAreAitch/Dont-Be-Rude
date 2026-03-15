import React from 'react';
import {
    Box,
    Typography,
    Card,
    CardContent,
    Button,
    Stack
} from '@mui/material';

const ScenarioCard = ({ scenario, onStart, size = 'medium' }) => {
    const { title, description, metadata, personas } = scenario;
    const difficulty = metadata?.difficulty || 'Beginner';

    const isLarge = size === 'large';

    return (
        <Card
            onClick={() => onStart(scenario)}
            sx={{
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                cursor: 'pointer',
                transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
                '&:hover': {
                    bgcolor: 'common.white',
                    // Offset shadow is smaller on mobile to avoid overflow
                    transform: { xs: 'translate(-2px, -2px)', sm: 'translate(-4px, -4px)' },
                    boxShadow: (theme) => ({
                        xs: `4px 4px 0 ${theme.palette.swiss.red}`,
                        sm: `8px 8px 0 ${theme.palette.swiss.red}`
                    }),
                    borderColor: 'swiss.red',
                    '& .train-btn': {
                        bgcolor: 'swiss.red',
                        borderColor: 'swiss.red',
                        color: 'common.white'
                    },
                    '& .difficulty-label': {
                        color: 'swiss.red'
                    }
                }
            }}
        >
            <CardContent sx={{
                flexGrow: 1,
                p: { xs: 3, sm: isLarge ? 6 : 4 },
                display: 'flex',
                flexDirection: 'column'
            }}>
                <Stack direction="row" spacing={1} alignItems="center" mb={isLarge ? { xs: 2, sm: 4 } : 2}>
                    <Typography className="difficulty-label" variant="overline" sx={{ transition: 'color 0.2s' }}>
                        {difficulty}
                    </Typography>
                    <Typography variant="overline" color="text.secondary" sx={{ opacity: 0.3 }}>
                        —
                    </Typography>
                    <Typography variant="overline" sx={{ opacity: 0.8 }}>
                        {personas.length} {personas.length === 1 ? 'AGENT' : 'AGENTS'}
                    </Typography>
                </Stack>

                <Typography
                    variant={isLarge ? 'h2' : 'h3'}
                    component="h2"
                    sx={{
                        mb: 2,
                        wordBreak: 'break-word',
                        fontSize: isLarge
                            ? { xs: '2rem', sm: '3rem', md: '4.5rem' }
                            : { xs: '1.5rem', sm: '2rem', md: '2.5rem' }
                    }}
                >
                    {title}
                </Typography>

                <Typography variant="body1" sx={{ mb: { xs: 4, sm: 6 }, opacity: 0.8, maxWidth: '450px' }}>
                    {description}
                </Typography>

                <Box sx={{ mt: 'auto' }}>
                    <Button
                        className="train-btn"
                        variant="outlined"
                        fullWidth
                        sx={{ py: { xs: 1.5, sm: 2.5 } }}
                    >
                        Initiate Training
                    </Button>
                </Box>
            </CardContent>
        </Card>
    );
};

export default React.memo(ScenarioCard);
