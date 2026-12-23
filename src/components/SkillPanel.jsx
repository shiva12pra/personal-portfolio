import { motion } from 'framer-motion';

function SkillPanel({ skill, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.3, delay: index * 0.03 }}
      className="rounded-xl border border-[#E5E7EB] bg-[#FAFAFA] p-5"
    >
      <h3 className="text-xs font-bold uppercase tracking-wider text-[#C66A3D]">
        {skill.category}
      </h3>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {skill.items.map((item) => (
          <span
            key={item}
            className="rounded-md border border-[#E5E7EB] bg-white px-2.5 py-1 text-xs font-semibold text-[#111827]"
          >
            {item}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

export default SkillPanel;
