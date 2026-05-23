import getDb from './db.js'

const getAllOrganizations = async() => {
    const db = getDb();
    const query = `
        SELECT organization_id, name, description, contact_email, logo_filename
      FROM public.organization;
    `;

    const result = await db.query(query);

    return result.rows;
}

export {getAllOrganizations}