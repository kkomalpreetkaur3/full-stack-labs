import { useQuery, useQueryClient } from '@tanstack/react-query'
import type { Role } from '../types/Role'
import { organizationService } from '../services/organizationService'
import { OrganizationForm } from './OrganizationForm'

export function Organization() {
    const queryClient = useQueryClient()

    const { data } = useQuery({
        queryKey: ['organizationRoles'],
        queryFn: () => organizationService.getRoles()
    })

    const roles = data ?? []

    function addRole(person: Role) {
        queryClient.setQueryData<Role[]>(
            ['organizationRoles'],
            currentRoles => [...(currentRoles ?? []), person]
        )
    }

    return (
        <main>
            <h2>Organization</h2>

            {roles.map(person => (
                <p
                    className="organization-row"
                    key={person.role}
                >
                    <span>
                        {person.firstName} {person.lastName}
                    </span>
                    <span>{person.role}</span>
                </p>
            ))}

            <OrganizationForm onAddRole={addRole} />
        </main>
    )
}