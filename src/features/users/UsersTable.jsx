
import { useEffect, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useUsers, userKeys } from "./queries";
import { fetchUsers } from "../../api/users";
import { useDebounce } from "../../hooks/useDebounce";
import TableToolbar from "./TableToolbar";
import TablePagination from "./TablePagination";
import SortableHeader from "./SortableHeader";
import EmptyState from "../../components/EmptyState";
import ErrorState from "../../components/ErrorState";

const columns = 7;

function SkeletonRows() {
  return (
    <>
      {Array.from({ length: 10 }).map((_, index) => (
        <tr key={index} className="skeleton-row">
          {Array.from({ length: columns }).map((_, columnIndex) => (
            <td key={columnIndex}>
              <span className="skeleton" />
            </td>
          ))}
        </tr>
      ))}
    </>
  );
}

export default function UsersTable({ params, update }) {
  const [search, setSearch] = useState(params.q);

  const queryClient = useQueryClient();

  const debouncedSearch = useDebounce(search, 500);

  useEffect(() => {
    setSearch(params.q);
  }, [params.q]);

  useEffect(() => {
    if (debouncedSearch !== params.q) {
      update({ q: debouncedSearch });
    }
  }, [debouncedSearch]);

  const { data, isLoading, isFetching, isError, refetch } =
    useUsers(params);

  const users = data?.users || [];
  const total = data?.total || 0;
  const totalPages = Math.ceil(total / params.pageSize);

  // Prefetch the next page before the user clicks Next.
  useEffect(() => {
    if (!data || params.page >= totalPages) {
      return;
    }

    const nextPageParams = {
      ...params,
      page: params.page + 1,
    };

    queryClient.prefetchQuery({
      queryKey: userKeys.list(nextPageParams),
      queryFn: () => fetchUsers(nextPageParams),
      staleTime: 30_000,
    });
  }, [data, params, totalPages, queryClient]);

  if (isError && !data) {
    return <ErrorState onRetry={refetch} />;
  }

  return (
    <section>
      <TableToolbar
        search={search}
        gender={params.gender}
        onSearchChange={setSearch}
        onGenderChange={(gender) => update({ gender, q: "" })}
      />

      {isFetching && (
        <p className="updating-indicator" role="status">
          Updating members...
        </p>
      )}

      <div className={`table-container ${isFetching && data ? "is-updating" : ""}`}>
        <table>
          <thead>
            <tr>
              <SortableHeader
                label="Name"
                sortKey="firstName"
                sortBy={params.sortBy}
                order={params.order}
                onSort={(sortBy, order) => update({ sortBy, order })}
              />

              <th>Email</th>
              <th>Phone</th>

              <SortableHeader
                label="Age"
                sortKey="age"
                sortBy={params.sortBy}
                order={params.order}
                onSort={(sortBy, order) => update({ sortBy, order })}
              />

              <th>Gender</th>
              <th>Company</th>
              <th>City</th>
            </tr>
          </thead>

          <tbody>
            {isLoading ? (
              <SkeletonRows />
            ) : users.map((user) => (
              <tr key={user.id}>
                <td>{user.firstName} {user.lastName}</td>
                <td>{user.email}</td>
                <td>{user.phone}</td>
                <td>{user.age}</td>
                <td>{user.gender}</td>
                <td>{user.company?.name || "—"}</td>
                <td>{user.address?.city || "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

     {!isLoading && users.length === 0 && (
  <EmptyState
    onClear={() => {
      setSearch("");
      update({ q: "", gender: "" });
    }}
  />
)}

      {isError && data && (
        <ErrorState onRetry={refetch} />
      )}

      <TablePagination
        page={params.page}
        pageSize={params.pageSize}
        total={total}
        onPageChange={(page) => update({ page })}
        onPageSizeChange={(pageSize) => update({ pageSize })}
      />
    </section>
  );
}
