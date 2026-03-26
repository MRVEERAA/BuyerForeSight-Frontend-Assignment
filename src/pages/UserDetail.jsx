import { useParams, useNavigate } from "react-router-dom";
import { useUsers } from "../hooks/useUsers";
import { formatAddress, formatWebsite } from "../utils/helpers";
import { motion } from "framer-motion";
import {
  FiMail,
  FiPhone,
  FiGlobe,
  FiMapPin,
  FiBriefcase,
  FiArrowLeft,
  FiExternalLink,
} from "react-icons/fi";

const UserDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { users, loading } = useUsers();

  const user = users.find((u) => u.id === Number(id));

  if (loading || !user)
    return (
      <div className="flex flex-col justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-indigo-500"></div>
        <p className="mt-4 text-gray-500 font-medium">Loading profile...</p>
      </div>
    );

  return (
    <div className="min-h-screen pt-24 pb-12 px-4 flex flex-col items-center">
      <div className="max-w-4xl w-full mb-6">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-sm font-bold text-gray-500 hover:text-indigo-600 transition-colors bg-white/50 dark:bg-gray-800/50 py-2 px-4 rounded-lg border border-gray-100 dark:border-gray-700"
        >
          <FiArrowLeft /> Back to Dashboard
        </button>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-4xl bg-white dark:bg-gray-900 rounded-3xl shadow-xl border border-gray-100 dark:border-gray-800 overflow-hidden"
      >
        <div className="p-8 md:p-12">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-10">
            <div className="flex items-center gap-5">
              <div className="h-20 w-20 rounded-2xl bg-indigo-50 dark:bg-indigo-900/20 flex items-center justify-center text-3xl font-bold text-indigo-600 border border-indigo-100 dark:border-indigo-800">
                {user.name.charAt(0)}
              </div>
              <div>
                <h1 className="text-3xl font-black text-gray-900 dark:text-white tracking-tight">
                  {user.name}
                </h1>
                <p className="text-gray-500 font-medium">@{user.username}</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-gray-50 dark:bg-gray-800 text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-gray-700 text-xs font-bold uppercase tracking-wider">
                <FiBriefcase className="text-indigo-500" /> {user.company.name}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Main Info */}
            <div className="lg:col-span-2 space-y-10">
              <section>
                <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-4">
                  Professional Profile
                </h3>
                <div className="relative p-6 rounded-2xl bg-gray-50 dark:bg-gray-800/40 border border-gray-100 dark:border-gray-700">
                  <p className="text-xl text-gray-700 dark:text-gray-200 italic font-medium leading-relaxed">
                    “{user.company.catchPhrase}”
                  </p>
                  <p className="mt-3 text-indigo-600 dark:text-indigo-400 font-semibold text-sm">
                    Strategy: {user.company.bs}
                  </p>
                </div>
              </section>

              <section>
                <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-4">
                  Primary Location
                </h3>
                <div className="flex items-start gap-4 p-6 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm">
                  <div className="p-3 bg-indigo-50 dark:bg-indigo-900/30 rounded-xl text-indigo-600">
                    <FiMapPin size={24} />
                  </div>
                  <div>
                    <p className="text-lg text-gray-800 dark:text-gray-200 font-bold">
                      {user.address.city}
                    </p>
                    <p className="text-gray-500 dark:text-gray-400">
                      {user.address.street}, {user.address.suite}
                    </p>
                    <p className="mt-2 text-xs font-mono text-gray-400">
                      Coordinates: {user.address.geo.lat},{" "}
                      {user.address.geo.lng}
                    </p>
                  </div>
                </div>
              </section>
            </div>

            <div className="space-y-8">
              <div className="p-6 rounded-2xl bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 shadow-sm space-y-6">
                <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest">
                  Connect
                </h3>
                <div className="space-y-5">
                  <ContactItem
                    icon={<FiMail />}
                    label="Email"
                    value={user.email}
                    href={`mailto:${user.email}`}
                  />
                  <ContactItem
                    icon={<FiPhone />}
                    label="Phone"
                    value={user.phone}
                  />
                  <ContactItem
                    icon={<FiGlobe />}
                    label="Website"
                    value={user.website}
                    href={formatWebsite(user.website)}
                    isExternal
                  />
                </div>
              </div>

              <button
                onClick={() => alert("Settings updated.")}
                className="w-full py-4 bg-gray-900 dark:bg-indigo-600 hover:bg-black dark:hover:bg-indigo-700 text-white rounded-2xl font-bold shadow-xl transition-all active:scale-95"
              >
                Edit Profile
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

const ContactItem = ({ icon, label, value, href, isExternal }) => (
  <div className="flex items-center gap-4">
    <div className="text-indigo-500 bg-indigo-50 dark:bg-indigo-900/20 p-2 rounded-lg">
      {icon}
    </div>
    <div className="flex flex-col min-w-0">
      <span className="text-[10px] uppercase font-black text-gray-400 tracking-tighter">
        {label}
      </span>
      {href ? (
        <a
          href={href}
          target={isExternal ? "_blank" : "_self"}
          rel="noreferrer"
          className="text-sm font-bold text-gray-700 dark:text-gray-200 hover:text-indigo-600 truncate flex items-center gap-1 transition-colors"
        >
          {value} {isExternal && <FiExternalLink size={12} />}
        </a>
      ) : (
        <span className="text-sm font-bold text-gray-700 dark:text-gray-200 truncate">
          {value}
        </span>
      )}
    </div>
  </div>
);

export default UserDetail;
