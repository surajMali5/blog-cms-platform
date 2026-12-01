import slugify from 'slugify';

export const makeSlug = (text) => slugify(text, { lower: true, strict: true, trim: true });

export const uniqueSlug = async (Model, text, excludeId) => {
  const base = makeSlug(text) || 'item';
  let slug = base;
  let i = 1;
  while (await Model.exists({ slug, ...(excludeId ? { _id: { $ne: excludeId } } : {}) })) {
    slug = `${base}-${i++}`;
  }
  return slug;
};
