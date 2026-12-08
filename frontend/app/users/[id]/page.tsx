import Link from "next/link";
import { Suspense } from "react";
import { getUser } from "../../lib/api";

export default function UserPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <main className="mx-auto w-full max-w-xl p-6 sm:p-10">
      <Link href="/" className="text-sm text-indigo-600 hover:underline">← Back to users</Link>
      <Suspense fallback={<p className="mt-6 text-slate-500">Loading user…</p>}>
        {params.then(({ id }) => <UserDetails id={id} />)}
      </Suspense>
    </main>
  );
}

async function UserDetails({ id }: { id: string }) {
  let result;
  try {
    result = await getUser(id);
  } catch {
    return <Message text="Could not reach the API. Is the backend running on port 8000?" />;
  }

  const { body } = result;
  if (!body.success) {
    return <Message text={body.errors?.join(", ") || body.message} />;
  }

  const user = body.data;
  return (
    <div className="mt-6 rounded-lg border border-slate-200 p-6">
      <h1 className="mb-4 text-2xl font-semibold text-slate-900">{user.name}</h1>
      <dl className="grid grid-cols-[6rem_1fr] gap-y-2 text-sm">
        <dt className="text-slate-500">ID</dt>
        <dd>{user.id}</dd>
        <dt className="text-slate-500">Email</dt>
        <dd>{user.email}</dd>
        <dt className="text-slate-500">Phone</dt>
        <dd>{user.phone}</dd>
      </dl>
    </div>
  );
}

function Message({ text }: { text: string }) {
  return (
    <div className="mt-6 rounded-md border border-red-200 bg-red-50 p-4 text-sm text-red-700">{text}</div>
  );
}
