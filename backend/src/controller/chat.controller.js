const { default: mongoose } = require("mongoose");
const { chatModel } = require("../models/chat/chat.model");
const messageModel = require("../models/chat/message.model");
const vectorService = require("../services/chat/vector.service");

async function createChat(req, res) {
  const { title } = req.body;
  const user = req.user;

  const chat = await chatModel.create({
    user: user._id,
    title,
  });

  res.status(201).json({
    message: "chat created successfully",

    chat: {
      _id: chat._id,
      title: chat.title,
      lastActivity: chat.lastActivity,
      user: chat.user,
    },
  });
}

async function getUserChats(req, res) {
  const user = req.user;

  const chats = await chatModel
    .find({ user: user._id })
    .sort({ updatedAt: -1 });

  res.status(200).json({
    chats: chats.map((chat) => ({
      _id: chat._id,
      title: chat.title,
      lastActivity: chat.lastActivity,
      user: chat.user,
    })),
  });
}

async function getChatMessages(req, res) {
  const { chatId } = req.params;

  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 20;
  const skip = (page - 1) * limit;

  if (!chatId || !mongoose.Types.ObjectId.isValid(chatId)) {
    return res.status(400).json({
      message: "Invalid chat ID.",
    });
  }

  const chat = await chatModel.findOne({
    _id: chatId,
    user: req.user._id,
  });

  if (!chat) {
    return res.status(404).json({
      message: "Chat not found.",
    });
  }

  const messages = await messageModel
    .find({ chat: chatId })
    .sort({ createdAt: 1 })
    .skip(skip)
    .limit(limit);

  res.status(200).json({
    messages: messages.map((message) => ({
      _id: message._id,
      content: message.content,
      role: message.role,
      chat: message.chat,
      createdAt: message.createdAt,
    })),
  });
}

async function deleteChat(req, res) {
  const user = req.user;
  const { chatId } = req.params;

  if (!chatId || !mongoose.Types.ObjectId.isValid(chatId)) {
    return res.status(400).json({ message: "Invalid chat ID." });
  }

  const chat = await chatModel.findOneAndDelete({
    _id: chatId,
    user: user._id,
  });

  if (!chat) {
    return res.status(404).json({
      message: "Chat not found or you don't have permission to delete it.",
    });
  }

  // Parallel delete — faster
  const [deletedMessages] = await Promise.all([
    messageModel.deleteMany({ chat: chatId }),
    vectorService
      .deleteVectorsByChatId(chatId)
      .catch((err) => console.error("Pinecone delete error:", err)),
  ]);

  res.status(200).json({
    message: "Chat deleted successfully.",
    deletedMessages: {
      count: deletedMessages.deletedCount,
      chatId,
    },
  });
}

async function searchUserChats(req, res) {
  try {
    const { query, page = 1, limit = 20 } = req.query;

    if (!query?.trim()) {
      return res.status(400).json({ message: "Search query is required." });
    }

    const userId = req.user._id;

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const [chats, totalChats] = await Promise.all([
      chatModel
        .find({
          user: userId,
          $text: { $search: query.trim() },
        })
        .skip(skip)
        .limit(parseInt(limit))
        .sort({ score: { $meta: "textScore" }, lastActivity: -1 })
        .lean(),

      chatModel.countDocuments({
        user: userId,
        $text: { $search: query.trim() },
      }),
    ]);

    return res.status(200).json({
      success: true,
      chats,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        totalPages: Math.ceil(total / parseInt(limit)),
      },
    });
  } catch (error) {
    console.error("Error searching user chats:", error);
    res.status(500).json({ message: "Internal server error." });
  }
}

module.exports = {
  createChat,
  getUserChats,
  getChatMessages,
  deleteChat,
  searchUserChats,
};
