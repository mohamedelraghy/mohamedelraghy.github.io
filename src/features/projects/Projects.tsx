import Box from '@mui/material/Box';

import { DrawLine, ProjectLinkButton, Reveal, SectionLabel, TechChips, Tile, tileGridGap } from '@/app/components';
import { STAGGER_SECONDS } from '@/app/theme';
import { profile } from '@/data';

export const Projects = () => {
    const { id, title } = profile.sections.projects;
    const { projects, labels } = profile;

    return (
        <Box component="section" id={id} aria-labelledby={`${id}-title`}>
            <SectionLabel id={`${id}-title`}>{title}</SectionLabel>
            <Box
                sx={{
                    display: 'grid',
                    // Stays at 2 columns on xl: 4 columns at 1240px would squeeze the descriptions.
                    // minmax(0, 1fr) lets a track shrink below its content's width, so long text wraps.
                    gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'repeat(2, minmax(0, 1fr))' },
                    gap: tileGridGap
                }}
            >
                {projects.map((project, index) => (
                    <Reveal key={project.name} delaySeconds={(index % 2) * STAGGER_SECONDS}>
                        <Tile
                            sx={{
                                height: '100%',
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '10px'
                            }}
                        >
                            <Box component="h3" sx={{ margin: 0, fontSize: '18px', fontWeight: 700, overflowWrap: 'anywhere' }}>
                                {project.name}
                            </Box>
                            {/* flexGrow pushes the chips and links to the bottom, so they line up across cards in a row */}
                            <Box component="p" sx={
                                { 
                                    margin: 0, 
                                    flexGrow: 1, 
                                    fontSize: '14px', 
                                    lineHeight: 1.55, 
                                    overflowWrap: 'anywhere' 
                                }
                            }>
                                {project.description}
                            </Box>
                            <TechChips items={project.tech} />
                            {(project.repoHref || project.liveHref) && (
                                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginTop: '4px' }}>
                                    {project.liveHref && (
                                        <ProjectLinkButton href={project.liveHref} variant="live">
                                            {labels.viewLive}
                                        </ProjectLinkButton>
                                    )}
                                    {project.repoHref && (
                                        <ProjectLinkButton href={project.repoHref} variant="code">
                                            {labels.viewCode}
                                        </ProjectLinkButton>
                                    )}
                                </Box>
                            )}
                        </Tile>
                    </Reveal>
                ))}
            </Box>
            <DrawLine />
        </Box>
    );
};
