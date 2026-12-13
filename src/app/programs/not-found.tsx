import { ProgramNotFoundScreen } from '@/src/features/programs/components/ProgramNotFoundScreen'

/**
 * Branded not-found UI for the programs segment. Rendered with a real
 * 404 status whenever /programs/[programSlug] cannot resolve a program.
 */
export default function ProgramNotFound() {
    return <ProgramNotFoundScreen />
}
