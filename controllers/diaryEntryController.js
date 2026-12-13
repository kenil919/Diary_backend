const DiaryEntry = require("../models/DiaryEntry");

// 1. Create Diary Entry
const createDiaryEntry = async (req, res) => {
  try {
    const { encryptedPayload, iv } = req.body;
    console.log("Create Diary API called");

    if (!encryptedPayload || !iv) {
      return res.status(400).json({
        success: false,
        message: "Encrypted payload and IV are required",
      });
    }

    const diaryEntry = await DiaryEntry.create({
      user: req.user.sub,
      encryptedPayload,
      iv,
    });

    return res.status(201).json({
      success: true,
      message: "Diary entry created successfully",
      data: diaryEntry,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// 2. Get All Diary Entries
const getDiaryList = async (req, res) => {
  try {
    console.log("List Api Working");
    const userId = req.user.sub;

    const diaries = await DiaryEntry.find({
      user: userId,
    })
      .sort({ createdAt: -1 })
      .select("_id user encryptedPayload iv createdAt updatedAt");

    return res.status(200).json({
      success: true,
      message: "Diary list fetched successfully",
      count: diaries.length,
      data: diaries,
    });
  } catch (error) {
    console.error("Diary list error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch diaries",
    });
  }
};

// 3. Get Single Diary Entry
const getDiaryEntryById = async (req, res) => {
  try {
    console.log("Get Diary Entry API called for ID:", req.params.id);
    const entry = await DiaryEntry.findOne({
      _id: req.params.id,
      user: req.user.sub,
    });

    if (!entry) {
      return res.status(404).json({
        success: false,
        message: "Diary entry not found",
      });
    }

    res.status(200).json({
      success: true,
      data: entry,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// 4. Update Diary Entry
const updateDiaryEntry = async (req, res) => {
  try {
    const { id } = req.params;
    const { encryptedPayload, iv } = req.body;

    if (!req.user?.sub) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
    }

    if (!encryptedPayload || !iv) {
      return res.status(400).json({
        success: false,
        message: "Encrypted payload and IV are required",
      });
    }

    const entry = await DiaryEntry.findOneAndUpdate(
      {
        _id: id,
        user: req.user.sub,
      },
      {
        $set: {
          encryptedPayload,
          iv,
        },
      },
      {
        new: true,
        runValidators: true,
      },
    );

    if (!entry) {
      return res.status(404).json({
        success: false,
        message: "Diary entry not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Diary entry updated successfully",
      data: entry,
    });
  } catch (error) {
    console.error("Update diary entry error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to update diary entry",
    });
  }
};

// 5. Delete Diary Entry
const deleteDiary = async (req, res) => {
  try {
    const { id } = req.params;

    const diary = await DiaryEntry.findOneAndDelete({
      _id: id,
      user: req.user.sub,
    });

    if (!diary) {
      return res.status(404).json({
        success: false,
        message: "Diary not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Diary deleted successfully",
    });
  } catch (error) {
    console.error("Delete diary error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to delete diary",
    });
  }
};

module.exports = {
  createDiaryEntry,
  getDiaryList,
  getDiaryEntryById,
  updateDiaryEntry,
  deleteDiary,
};
