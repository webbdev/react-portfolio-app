import React, { useEffect, useState, useRef } from 'react';
import { getProjects, getProjectCount } from '../services/api';
import ProjectListing from './ProjectListing';
import Spinner from './Spinner';

// Three cards per row from 1280px, so show full rows there
const getBatchSize = () => (window.matchMedia('(min-width: 1280px)').matches ? 6 : 4);

const ProjectListings = () => {
    const [batchSize] = useState(getBatchSize);
    const [projects, setProjects] = useState([]);
    const [visibleProjects, setVisibleProjects] = useState(batchSize);
    const [totalProjects, setTotalProjects] = useState(0);
    const [loading, setLoading] = useState(true);
    const [isFadingIn, setIsFadingIn] = useState(false);

    // Ref to track the first newly loaded project
    const firstNewProjectRef = useRef(null);
    // Track the index where the new batch starts
    const [scrollTargetIndex, setScrollTargetIndex] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [projectData, projectCount] = await Promise.all([
                    getProjects(),
                    getProjectCount(),
                ]);
                setProjects(projectData);
                setTotalProjects(projectCount);
            } catch (error) {
                console.log('Error fetching data', error);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    // After visibleProjects updates, scroll to the first new project
    useEffect(() => {
        if (scrollTargetIndex !== null && firstNewProjectRef.current) {
            // Offset a bit from the top so the project isn't flush against the viewport edge
            const yOffset = -80;
            const element = firstNewProjectRef.current;
            const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;

            window.scrollTo({ top: y, behavior: 'smooth' });
        }
    }, [visibleProjects, scrollTargetIndex]);

    const handleLoadMore = () => {
        setIsFadingIn(false);
        // Capture the index of what will be the first new project
        const newBatchStart = visibleProjects;
        setScrollTargetIndex(newBatchStart);

        setTimeout(() => {
            setVisibleProjects((prevVisible) => prevVisible + batchSize);
            setIsFadingIn(true);
        }, 100);
    };

    return (
        <>
            <section id="projects" className="container">
                <div className="mb-12 md:mb-20">
                    {loading ? (
                        <Spinner />
                    ) : (
                        <>
                            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10 md:gap-12 lg:gap-20 xl:gap-12">
                                {projects.slice(0, visibleProjects).map((project, index) => (
                                    <div
                                        key={project.id}
                                        ref={index === scrollTargetIndex ? firstNewProjectRef : null}
                                        className={`${
                                            isFadingIn && index >= visibleProjects - batchSize
                                                ? 'animate-fadeIn'
                                                : ' '
                                        }`}
                                    >
                                        <ProjectListing project={project} />
                                    </div>
                                ))}
                            </div>
                            {visibleProjects < totalProjects && (
                                <div className="text-center mt-10 md:mt-12 lg:mt-16">
                                    <button
                                        onClick={handleLoadMore}
                                        className="px-4 py-2 underline underline-offset-4 hover:underline-offset-8"
                                    >
                                        Load More
                                    </button>
                                </div>
                            )}
                        </>
                    )}
                </div>
            </section>
        </>
    );
};

export default ProjectListings;
