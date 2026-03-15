import React, { useState } from 'react';
import { Box, Container, Typography, Grid } from '@mui/material';
import ScenarioCard from '../../components/scenarios/ScenarioCard';
import PersonaModal from '../../components/scenarios/PersonaModal';

/**
 * Premium mosaic grid span pattern.
 * Pattern: 8 wide, 4 narrow, 4 narrow, 4 narrow, 4 narrow, 8 wide, 6 even, 6 even.
 */
const MOSAIC_PATTERN = [8, 4, 4, 4, 4, 8, 6, 6];

const Index = ({ scenarios = [] }) => {
    const [selectedScenario, setSelectedScenario] = useState(null);
    const [modalOpen, setModalOpen] = useState(false);

    const handleStart = (scenario) => {
        setSelectedScenario(scenario);
        setModalOpen(true);
    };

    const handleClose = () => {
        setModalOpen(false);
    };

    return (
        <Box sx={{ py: { xs: 10, md: 15 }, bgcolor: 'background.default' }}>
            <Container maxWidth="xl">
                <Box sx={{ mb: 12, position: 'relative' }}>
                    <Box sx={{
                        position: 'absolute',
                        left: { xs: -16, sm: -32 },
                        top: 0,
                        bottom: 0,
                        width: { xs: '4px', sm: '8px' },
                        bgcolor: 'swiss.red'
                    }} />

                    <Typography variant="overline" color="secondary" sx={{ mb: 2, display: 'block' }}>
                        Tactical Social Integration
                    </Typography>

                    <Typography variant="h1" sx={{ mb: 4, maxWidth: '1000px' }}>
                        Don't<br />Be Rude.
                    </Typography>

                    <Typography variant="h5" sx={{
                        color: 'text.secondary',
                        fontWeight: 600,
                        maxWidth: '800px',
                        lineHeight: 1.4,
                        fontSize: { xs: '1.125rem', sm: '1.5rem' }
                    }}>
                        A high-fidelity simulator for navigating high-stakes interpersonal dynamics.
                        Calibrate your tactical empathy.
                    </Typography>
                </Box>

                {scenarios.length === 0 ? (
                    <Box sx={{ py: 20, textAlign: 'center', border: '3px solid', borderColor: 'divider' }}>
                        <Typography variant="h4">CORE_DATA_NOT_FOUND</Typography>
                    </Box>
                ) : (
                    <Grid container spacing={3}>
                        {scenarios.map((scenario, index) => {
                            const span = MOSAIC_PATTERN[index % MOSAIC_PATTERN.length];
                            return (
                                <Grid item xs={12} md={span} key={scenario.id}>
                                    <ScenarioCard
                                        scenario={scenario}
                                        onStart={handleStart}
                                        size={span >= 8 ? 'large' : 'medium'}
                                    />
                                </Grid>
                            );
                        })}
                    </Grid>
                )}
            </Container>

            <PersonaModal
                open={modalOpen}
                scenario={selectedScenario}
                onClose={handleClose}
            />
        </Box>
    );
};

export default React.memo(Index);
