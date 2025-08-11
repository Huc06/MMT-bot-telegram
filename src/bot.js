const { Telegraf } = require('telegraf');
const { message } = require('telegraf/filters');
const config = require('./config');
const log = require('./logger');
const { handleMomentumCommand, handleMomentumCallback, handlePoolCallback } = require('./commands/momentum');

// Init bot
const bot = new Telegraf(config.botToken);

// Main menu keyboard
const mainMenuKeyboard = {
  reply_markup: {
    inline_keyboard: [
      [
        { text: '🚀 Momentum', callback_data: 'main:momentum' }
      ],
      [
        { text: '📊 Portfolio', callback_data: 'main:portfolio' },
        { text: '⚙️ Settings', callback_data: 'main:settings' }
      ]
    ]
  }
};

function buildSettingsText() {
  return (
    '⚙️ **Bot Settings**\n\n' +
    '**Network Configuration:**\n' +
    `• MMT Network: ${config.mmt.network}\n` +
    `• Default Slippage: ${config.mmt.defaultSlippageBps / 100}%\n\n` +
    '**Momentum Settings:**\n' +
    `• Update Interval: ${config.momentum.updateInterval / 60000} minutes\n` +
    `• Min Score: ${config.momentum.minMomentumScore}\n` +
    `• Max Positions: ${config.momentum.maxPositions}`
  );
}

bot.start((ctx) => {
  ctx.reply(
    '🚀 **Welcome to Momentum Bot!**\n\n' +
    'Advanced momentum trading bot powered by MMT Finance CLMM SDK.\n\n' +
    'Quick tips:\n' +
    '• Use /menu to open the main menu\n' +
    '• Use /momentum to open the momentum dashboard\n' +
    '• Use /help for guidance',
    {
      parse_mode: 'Markdown',
      ...mainMenuKeyboard
    }
  );
});

// Main menu command
bot.command('menu', (ctx) => {
  ctx.reply(
    '🏠 **Main Menu**\n\n' +
    'Select an option:',
    {
      parse_mode: 'Markdown',
      ...mainMenuKeyboard
    }
  );
});

// Momentum shortcut
bot.command('momentum', (ctx) => handleMomentumCommand(ctx));

// Settings shortcut
bot.command('settings', (ctx) => {
  ctx.reply(buildSettingsText(), {
    parse_mode: 'Markdown',
    reply_markup: {
      inline_keyboard: [[{ text: '🔙 Back to Main Menu', callback_data: 'main:back' }]]
    }
  });
});

// Help command
bot.command('help', (ctx) => {
  const helpText = [
    '🆘 **Help**',
    '',
    'Available commands:',
    '• /start - Start the bot',
    '• /menu - Open main menu',
    '• /momentum - Momentum dashboard',
    '• /settings - View current settings',
    '• /help - Show this help',
    '',
    'Tip: Use the inline buttons for quick navigation.'
  ].join('\n');

  ctx.reply(helpText, { parse_mode: 'Markdown', ...mainMenuKeyboard });
});

// Callback handler for main menu and momentum features
bot.on('callback_query', async (ctx) => {
  const data = ctx.callbackQuery.data;

  try {
    if (data.startsWith('main:')) {
      await handleMainMenuCallback(ctx);
    } else if (data.startsWith('momentum:')) {
      await handleMomentumCallback(ctx);
    } else if (data.startsWith('pool:') || data.startsWith('liquidity:')) {
      await handlePoolCallback(ctx);
    } else {
      await ctx.answerCbQuery('Unknown callback');
    }
  } catch (error) {
    log.error('Callback handler error:', error);
    await ctx.answerCbQuery('❌ Error processing request');
  }
});

async function handleMainMenuCallback(ctx) {
  const data = ctx.callbackQuery.data;
  
  if (data === 'main:momentum') {
    await handleMomentumCommand(ctx);
  } else if (data === 'main:portfolio') {
    await ctx.editMessageText(
      '📊 **Portfolio Overview**\n\n' +
      'This feature will be available soon!\n\n' +
      'You\'ll be able to view your:\n' +
      '• 💰 Token balances\n' +
      '• 💧 Liquidity positions\n' +
      '• 📈 Performance metrics\n' +
      '• 💸 Fee earnings',
      {
        parse_mode: 'Markdown',
        reply_markup: {
          inline_keyboard: [
            [{ text: '🔙 Back to Main Menu', callback_data: 'main:back' }]
          ]
        }
      }
    );
  } else if (data === 'main:settings') {
    await ctx.editMessageText(buildSettingsText(), {
      parse_mode: 'Markdown',
      reply_markup: {
        inline_keyboard: [
          [{ text: '🔙 Back to Main Menu', callback_data: 'main:back' }]
        ]
      }
    });
  } else if (data === 'main:back') {
    await ctx.editMessageText(
      '🏠 **Main Menu**\n\n' +
      'Select an option:',
      {
        parse_mode: 'Markdown',
        ...mainMenuKeyboard
      }
    );
  }
}

// Optional echo for text messages
bot.on(message('text'), (ctx) => {
  if (!ctx.message.text.startsWith('/')) {
    return ctx.reply(
      '💡 **Tip**: Use /menu to access the main menu with all available features!',
      {
        parse_mode: 'Markdown',
        ...mainMenuKeyboard
      }
    );
  }
});

bot.catch((err, ctx) => {
  log.error(`Bot error for update ${ctx.update?.update_id}:`, err);
});

async function registerBotCommands() {
  try {
    await bot.telegram.setMyCommands([
      { command: 'start', description: 'Start the bot' },
      { command: 'menu', description: 'Open main menu' },
      { command: 'momentum', description: 'Open momentum dashboard' },
      { command: 'settings', description: 'View current settings' },
      { command: 'help', description: 'Show help' },
    ]);
    log.info('Bot commands registered');
  } catch (e) {
    log.warn('Failed to register bot commands:', e?.message || e);
  }
}

bot.launch().then(async () => {
  log.info('Momentum Bot launched successfully!');
  log.info(`Network: ${config.mmt.network}`);
  log.info('Features: Momentum Trading + Liquidity Management');
  await registerBotCommands();
}).catch((e) => {
  log.error('Failed to launch bot:', e);
  process.exit(1);
});

process.once('SIGINT', () => bot.stop('SIGINT'));
process.once('SIGTERM', () => bot.stop('SIGTERM'));