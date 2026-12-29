import React, { useEffect, useState, useRef } from 'react';
import { getProjects } from '../services/api';
import ProjectListing from './ProjectListing';
import Spinner from './Spinner';

// Each filter matches the "tags" of the projects in public/data.json
const FILTERS = ['All', 'FastAPI', 'AI', 'React', 'Next.js', 'TS/JS', 'BigCommerce', 'Sanity'];

const ProjectListings = () => {
    const [projects, setProjects] = useState([]);
    const [visibleProjects, setVisibleProjects] = useState(4);
    const [activeFilter, setActiveFilter] = useState('All');
    const [loading, setLoading] = useState(true);
    const [isFadingIn, setIsFadingIn] = useState(false);

    // Ref to track the first newly loaded project
    const firstNewProjectRef = useRef(null);
    // Track the index where the new batch starts
    const [scrollTargetIndex, setScrollTargetIndex] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                setProjects(await getProjects());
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
            setVisibleProjects((prevVisible) => prevVisible + 4);
            setIsFadingIn(true);
        }, 100);
    };

    const handleFilter = (filter) => {
        setActiveFilter(filter);
        setVisibleProjects(4);
        setIsFadingIn(false);
        setScrollTargetIndex(null);
    };

    // "All" loads in batches; a filter shows every match at once
    const isFiltered = activeFilter !== 'All';
    const shownProjects = isFiltered
        ? projects.filter((project) => project.tags?.includes(activeFilter))
        : projects.slice(0, visibleProjects);

    return (
        <>
            <section id="projects" className="container">
                <div className="mb-12 md:mb-20">
                    {loading ? (
                        <Spinner />
                    ) : (
                        <>
                            <div role="group" aria-label="Filter projects" className="hidden sm:flex flex-wrap gap-4 mb-8 md:mb-14">
                                {FILTERS.map((filter) => (
                                    <button
                                        key={filter}
                                        type="button"
                                        aria-pressed={activeFilter === filter}
                                        onClick={() => handleFilter(filter)}
                                        className={`border px-4 md:px-5 py-2 text-[15px] md:text-[16px] transition-colors ${
                                            activeFilter === filter
                                                ? 'bg-dark-red border-dark-red text-white'
                                                : 'border-gray-300 hover:border-black'
                                        }`}
                                    >
                                        {filter}
                                    </button>
                                ))}
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12 lg:gap-20 xl:gap-[6.5rem]">
                                {shownProjects.map((project, index) => (
                                    <div
                                        key={project.id}
                                        ref={index === scrollTargetIndex ? firstNewProjectRef : null}
                                        className={`${
                                            isFadingIn && index >= visibleProjects - 4
                                                ? 'animate-fadeIn'
                                                : ' '
                                        }`}
                                    >
                                        <ProjectListing project={project} />
                                    </div>
                                ))}
                            </div>
                            {!isFiltered && visibleProjects < projects.length && (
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
