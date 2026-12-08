import Link from "next/link";
import { Suspense } from "react";
import { getUsers, type UserQuery } from "./lib/api";

type SearchParams = { [key: string]: string | string[] | undefined };

const first = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? "";

export default function Page({ searchParams }: { searchParams: Promise<SearchParams> }) {
  return (
    <main className="mx-auto w-full max-w-4xl p-6 sm:p-10">
      <h1 className="mb-6 text-2xl font-semibold text-slate-900">Users</h1>
      <Suspense fallback={<p className="text-slate-500">Loading users…</p>}>
        {searchParams.then((sp) => (
          <UsersSection
            query={{
              name: first(sp.name),
              email: first(sp.email),
              page: first(sp.page),
              limit: first(sp.limit),
            }}
          />
        ))}
      </Suspense>
    </main>
  );
}

function SearchForm({ query }: { query: UserQuery }) {
  const input =
    "block w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-600/20";
  return (
    <form method="GET" className="mb-6 grid gap-4 sm:grid-cols-[1fr_1fr_7rem_auto] sm:items-end">
      <div>
        <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-slate-700">Name</label>
        <input id="name" name="name" defaultValue={query.name} placeholder="e.g. Leanne" className={input} />
      </div>
      <div>
        <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-slate-700">Email</label>
        <input id="email" name="email" defaultValue={query.email} placeholder="e.g. .biz" className={input} />
      </div>
      <div>
        <label htmlFor="limit" className="mb-1.5 block text-sm font-medium text-slate-700">Per page</label>
        <select id="limit" name="limit" defaultValue={query.limit || "5"} className={input}>
          {["3", "5", "10", "20"].map((n) => (
            <option key={n} value={n}>{n}</option>
          ))}
        </select>
      </div>
      <div className="flex gap-2">
        <button type="submit" className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700">
          Search
        </button>
        <Link href="/" className="rounded-md border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">
          Reset
        </Link>
      </div>
    </form>
  );
}

async function UsersSection({ query }: { query: UserQuery }) {
  let result;
  try {
    result = await getUsers(query);
  } catch {
    return (
      <>
        <SearchForm query={query} />
        <ErrorBox message="Could not reach the API. Is the backend running on port 8000?" />
      </>
    );
  }

  if (!result.success) {
    return (
      <>
        <SearchForm query={query} />
        <ErrorBox message={result.message} errors={result.errors} />
      </>
    );
  }

  const { data: users, pagination } = result;

  const pageHref = (page: number) => {
    const params = new URLSearchParams();
    if (query.name) params.set("name", query.name);
    if (query.email) params.set("email", query.email);
    if (query.limit) params.set("limit", query.limit);
    params.set("page", String(page));
    return `/?${params}`;
  };

  return (
    <>
      <SearchForm query={query} />

      <div className="overflow-x-auto rounded-lg border border-slate-200">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-slate-600">
            <tr>
              <th className="px-4 py-3 font-medium">ID</th>
              <th className="px-4 py-3 font-medium">Name</th>
              <th className="px-4 py-3 font-medium">Email</th>
              <th className="px-4 py-3 font-medium">Phone</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {users.length === 0 ? (
              <tr>
                <td colSpan={4} className="px-4 py-6 text-center text-slate-500">No users found.</td>
              </tr>
            ) : (
              users.map((user) => (
                <tr key={user.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3 tabular-nums">{user.id}</td>
                  <td className="px-4 py-3">
                    <Link href={`/users/${user.id}`} className="text-indigo-600 hover:underline">{user.name}</Link>
                  </td>
                  <td className="px-4 py-3">{user.email}</td>
                  <td className="px-4 py-3">{user.phone}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <nav className="mt-4 flex items-center justify-between text-sm text-slate-600">
        <span>
          {pagination.total} user{pagination.total === 1 ? "" : "s"} · page {pagination.page} of {Math.max(pagination.totalPages, 1)}
        </span>
        <div className="flex gap-2">
          {pagination.page > 1 ? (
            <Link href={pageHref(pagination.page - 1)} className="rounded-md border border-slate-300 px-3 py-1.5 hover:bg-slate-50">Previous</Link>
          ) : (
            <span className="rounded-md border border-slate-200 px-3 py-1.5 text-slate-300">Previous</span>
          )}
          {pagination.page < pagination.totalPages ? (
            <Link href={pageHref(pagination.page + 1)} className="rounded-md border border-slate-300 px-3 py-1.5 hover:bg-slate-50">Next</Link>
          ) : (
            <span className="rounded-md border border-slate-200 px-3 py-1.5 text-slate-300">Next</span>
          )}
        </div>
      </nav>
    </>
  );
}

function ErrorBox({ message, errors }: { message: string; errors?: string[] }) {
  return (
    <div className="rounded-md border border-red-200 bg-red-50 p-4 text-sm text-red-700">
      <p className="font-medium">{message}</p>
      {errors && errors.length > 0 && (
        <ul className="mt-2 list-disc pl-5">
          {errors.map((e) => <li key={e}>{e}</li>)}
        </ul>
      )}
    </div>
  );
}
