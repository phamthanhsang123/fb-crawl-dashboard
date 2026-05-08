"use client";

import { useEffect, useState } from "react";
import {
  Activity,
  Users,
  MessageCircle,
  Share2,
  ThumbsUp,
  ExternalLink,
  Play,
  Loader2,
  Clock3,
  CheckCircle2,
} from "lucide-react";

export default function Home() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);



  const runCrawler = async () => {
    try {
      setLoading(true);

      const response = await fetch(
        "/api/run-all"
      );

      const data = await response.json();

      setResult(data);

    } catch (error) {
      console.error(error);
      alert("API Error");
    } finally {
      setLoading(false);
    }
  };


  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 text-slate-800">

      {/* HEADER */}
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-white/70 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">

          <div className="flex items-center gap-4">

            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center shadow-lg shadow-blue-500/30">
              <Activity className="text-white w-7 h-7" />
            </div>

            <div>
              <h1 className="text-3xl font-black tracking-tight text-slate-900">
                FB Crawl Dashboard
              </h1>

              <p className="text-slate-500 mt-1">
                Real-time Facebook monitoring platform
              </p>
            </div>

          </div>

          <div className="flex items-center gap-3 bg-emerald-50 border border-emerald-200 px-5 py-3 rounded-2xl">

            <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse"></div>

            <span className="font-semibold text-emerald-700">
              SYSTEM ONLINE
            </span>

          </div>

        </div>
      </header>

      {/* BODY */}
      <div className="max-w-7xl mx-auto px-6 py-10">

        {/* CONTROL PANEL */}
        <div className="bg-white border border-slate-200 rounded-[32px] shadow-xl shadow-slate-200/50 p-8 mb-10">

          <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-8">

            <div>

              <h2 className="text-4xl font-black text-slate-900 mb-3">
                Facebook Group Crawler
              </h2>

              <p className="text-slate-500 text-lg leading-relaxed max-w-2xl">
                Trigger the VM crawler to fetch latest Facebook group data,
                top engagement posts and real-time analytics.
              </p>

            </div>

            <button
              onClick={runCrawler}
              disabled={loading}
              className={`
                relative overflow-hidden
                flex items-center justify-center gap-3
                px-10 py-5 rounded-3xl
                font-bold text-lg text-white
                transition-all duration-300
                shadow-xl
                min-w-[260px]

                ${loading
                  ? "bg-blue-500 cursor-not-allowed"
                  : "bg-gradient-to-r from-blue-600 to-indigo-600 hover:scale-[1.02] active:scale-95 hover:shadow-blue-500/30"
                }
              `}
            >

              {loading && (
                <div className="absolute inset-0 bg-white/10 animate-pulse"></div>
              )}

              {loading ? (
                <>
                  <Loader2 className="w-6 h-6 animate-spin" />
                  Crawling...
                </>
              ) : (
                <>
                  <Play className="w-6 h-6" />
                  Run Crawl
                </>
              )}

            </button>

          </div>

        </div>

        {/* SUMMARY */}
        {result && (

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">

            <SummaryCard
              title="Total Groups"
              value={result?.groups?.length || 0}
              icon={<Users className="w-6 h-6" />}
              color="blue"
            />

            <SummaryCard
              title="Crawler Status"
              value={result.status}
              icon={<CheckCircle2 className="w-6 h-6" />}
              color="green"
            />

            <SummaryCard
              title="Duration"
              value={result.duration}
              icon={<Clock3 className="w-6 h-6" />}
              color="orange"
            />

            <SummaryCard
              title="Total Engagement"
              value={
                result?.groups?.reduce(
                  (sum: number, g: any) =>
                    sum + (g.top_post?.engagement || 0),
                  0
                )
              }
              icon={<ThumbsUp className="w-6 h-6" />}
              color="purple"
            />

          </div>

        )}

        {/* LOADING */}
        {loading && (

          <div className="grid lg:grid-cols-2 gap-8">

            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="bg-white rounded-[32px] border border-slate-200 p-8 animate-pulse"
              >

                <div className="h-8 bg-slate-200 rounded-xl w-2/3 mb-4"></div>

                <div className="h-4 bg-slate-100 rounded-xl w-1/2 mb-8"></div>

                <div className="grid grid-cols-3 gap-4 mb-8">
                  <div className="h-24 bg-slate-100 rounded-2xl"></div>
                  <div className="h-24 bg-slate-100 rounded-2xl"></div>
                  <div className="h-24 bg-slate-100 rounded-2xl"></div>
                </div>

                <div className="h-64 bg-slate-100 rounded-3xl"></div>

              </div>
            ))}

          </div>

        )}

        {/* GROUPS */}
        {!loading && result && (

          <div>

            <div className="flex items-center justify-between mb-8 flex-wrap gap-4">

              <div>

                <h2 className="text-4xl font-black text-slate-900">
                  Crawl Results
                </h2>

                <p className="text-slate-500 mt-2 text-lg">
                  Monitoring {result?.groups?.length || 0} Facebook groups
                </p>

              </div>

            </div>

            <div className="grid lg:grid-cols-2 gap-8">

              {result?.groups?.map((group: any, index: number) => (

                <div
                  key={index}
                  className="bg-white border border-slate-200 rounded-[32px] overflow-hidden shadow-xl shadow-slate-200/50 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
                >

                  {/* TOP HEADER */}
                  <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-sky-500 p-7 text-white">

                    <div className="flex items-start justify-between gap-5">

                      <div className="flex-1">

                        <h2 className="text-2xl font-black leading-tight">
                          {group.group_title}
                        </h2>

                        <a
                          href={group.group_url}
                          rel="noopener noreferrer"
                          className="mt-3 inline-flex items-center gap-2 text-blue-100 hover:text-white transition-all text-sm break-all"
                        >
                          Open Facebook Group
                          <ExternalLink className="w-4 h-4" />
                        </a>

                      </div>

                      <div className="bg-white/15 backdrop-blur-md rounded-2xl px-5 py-4 min-w-[120px] text-center border border-white/20">

                        <p className="text-sm text-blue-100 mb-1">
                          Members
                        </p>

                        <h3 className="text-2xl font-black">
                          {group.member_count}
                        </h3>

                      </div>

                    </div>

                  </div>

                  {/* CONTENT */}
                  <div className="p-7">

                    {/* STATS */}
                    <div className="grid grid-cols-3 gap-4 mb-8">

                      <StatCard
                        label="Status"
                        value={
                          group.crawl_status === "SUCCESS"
                            ? "Success"
                            : group.crawl_status === "ERROR"
                              ? "Error"
                              : group.crawl_status
                        }
                        icon={<CheckCircle2 className="w-5 h-5" />}
                        color="green"
                      />

                      <StatCard
                        label="Posts"
                        value={group.posts_fetched}
                        icon={<MessageCircle className="w-5 h-5" />}
                        color="blue"
                      />

                      <StatCard
                        label="Engagement"
                        value={group.top_post?.engagement || 0}
                        icon={<ThumbsUp className="w-5 h-5" />}
                        color="orange"
                      />

                    </div>

                    {/* TOP POST */}
                    {group.top_post ? (

                      <div className="bg-gradient-to-br from-slate-50 to-blue-50 border border-blue-100 rounded-[28px] p-6">

                        <div className="flex items-center justify-between mb-6">

                          <h3 className="text-2xl font-black text-slate-900">
                            Top Post
                          </h3>

                          <div className="bg-red-500 text-white text-sm px-4 py-2 rounded-2xl font-bold animate-pulse">
                            HOT POST
                          </div>

                        </div>

                        {/* USER */}
                        <div className="flex items-center gap-4 mb-6">

                          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-black text-xl shadow-lg">
                            {group.top_post.user?.charAt(0)}
                          </div>

                          <div>

                            <p className="text-slate-500 text-sm">
                              Posted by
                            </p>

                            <h4 className="text-xl font-bold text-slate-900">
                              {group.top_post.user}
                            </h4>

                          </div>

                        </div>

                        {/* CONTENT */}
                        <div className="bg-white rounded-3xl border  border-slate-200 p-5 text-slate-700 leading-relaxed mb-6 shadow-sm line-clamp-5">

                          {group.top_post.text}

                        </div>

                        {/* STATS */}
                        <div className="grid grid-cols-3 gap-4 mb-6">

                          <MiniStat
                            label="Likes"
                            value={group.top_post.likesCount}
                            icon={<ThumbsUp className="w-4 h-4" />}
                          />

                          <MiniStat
                            label="Comments"
                            value={group.top_post.commentsCount}
                            icon={<MessageCircle className="w-4 h-4" />}
                          />

                          <MiniStat
                            label="Shares"
                            value={group.top_post.sharesCount}
                            icon={<Share2 className="w-4 h-4" />}
                          />

                        </div>

                        {/* BUTTON */}
                        <a
                          href={group.top_post.url}
                          target="_blank"
                          className="flex items-center justify-center gap-3 w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:opacity-90 transition-all text-white font-bold py-4 rounded-2xl shadow-lg"
                        >

                          Open Facebook Post

                          <ExternalLink className="w-5 h-5" />

                        </a>

                      </div>

                    ) : (

                      <div className="bg-yellow-50 border border-yellow-200 rounded-[28px] p-6">

                        <h3 className="text-2xl font-bold text-yellow-700 mb-2">
                          No Top Post
                        </h3>

                        <p className="text-yellow-800">
                          No posts detected in the last 24 hours.
                        </p>

                      </div>

                    )}

                  </div>

                </div>

              ))}

            </div>

          </div>

        )}

      </div>

    </main>
  );
}

/* COMPONENTS */

function SummaryCard({
  title,
  value,
  icon,
  color,
}: any) {

  const colors: any = {
    blue: "from-blue-50 to-blue-100 text-blue-700 border-blue-200",
    green: "from-emerald-50 to-emerald-100 text-emerald-700 border-emerald-200",
    orange: "from-orange-50 to-orange-100 text-orange-700 border-orange-200",
    purple: "from-violet-50 to-violet-100 text-violet-700 border-violet-200",
  };

  return (
    <div className={`bg-gradient-to-br ${colors[color]} border rounded-3xl p-6 shadow-sm`}>

      <div className="flex items-center justify-between mb-5">

        <div className="w-12 h-12 rounded-2xl bg-white/70 flex items-center justify-center shadow-sm">
          {icon}
        </div>

      </div>

      <p className="text-sm font-semibold opacity-70 mb-2">
        {title}
      </p>

      <h3 className="text-3xl font-black">
        {value}
      </h3>

    </div>
  );
}

function StatCard({
  label,
  value,
  icon,
  color,
}: any) {

  const colors: any = {
    green: "bg-emerald-50 text-emerald-700 border-emerald-200",
    blue: "bg-blue-50 text-blue-700 border-blue-200",
    orange: "bg-orange-50 text-orange-700 border-orange-200",
  };

  return (
    <div className={`rounded-3xl border p-5 ${colors[color]}`}>

      <div className="flex items-center gap-2 mb-3 opacity-80">
        {icon}
        <p className="text-sm font-medium">
          {label}
        </p>
      </div>

      <h3 className="text-2xl font-black">
        {value}
      </h3>

    </div>
  );
}

function MiniStat({
  label,
  value,
  icon,
}: any) {

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-4">

      <div className="flex items-center gap-2 text-slate-500 text-sm mb-2">
        {icon}
        {label}
      </div>

      <h3 className="text-2xl font-black text-slate-900">
        {value}
      </h3>

    </div>
  );
}