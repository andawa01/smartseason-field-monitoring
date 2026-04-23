import db from "../config/db.js";

// status logic
function getStatus(field) {
    if (field.stage === "Harvested") return "Completed";

    const today = new Date();
    const planted = new Date(field.planted_date);

    const days = (today - planted) / (1000 * 60 * 60 * 24);

    if (days > 90 && field.stage !== "Ready") return "At Risk";

    return "Active";
}

//GET fields
export const getFields = async (req, res) => {
    let query = `SELECT f.*, u.name AS agent_name
    FROM fields f
    LEFT JOIN users u ON f.assigned_to = u.id`;

    let params = [];

    if (req.user.role === "Agent") {
        query += " WHERE f.assigned_to = ?";
        params.push(req.user.id);
    }

    const [fields] = await db.query(query, params);
    const result = fields.map((field) => ({
        ...field,
        status: getStatus(field)
    }));

    res.json(result);
}

// Create field (admin)
export const createField = async (req, res) => {
    const { name, cropType, plantingDate, assignedTo } = req.body;

    await db.query(
        "INSERT INTO fields (name, crop_type, planting_date, assigned_to) VALUES (?, ?, ?, ?)",
        [name, cropType, plantingDate, assignedTo]
    );

    res.status(201).json({ message: "Field created successfully" });
}

// Update field (agent)
export const updateField = async (req, res) => {
    const { id } = req.params;
    const { stage, note } = req.body;

    //update stage
    await db.query("UPDATE fields SET stage = ? WHERE id = ?", [stage, id]);

    //add note
    await db.query("INSERT INTO field_updates (field_id, agent_id, note, stage) VALUES (?, ?, ?, ?)", [id, req.user.id, note, stage]);

    res.json({ message: "Field updated successfully" });
}