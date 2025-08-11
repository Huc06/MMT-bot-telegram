const { Markup } = require('telegraf');
const momentumService = require('../services/momentumService');
const config = require('../config');
const log = require('../logger');

// Available pools for momentum analysis
const AVAILABLE_POOLS = {
  'SUI-USDC': {
    name: 'SUI/USDC',
    description: 'Sui to USDC pool',
    poolId: config.pools[config.mmt.network]['SUI-USDC'] || '0x...',
    tokenA: 'SUI',
    tokenB: 'USDC'
  },
  'SUI-USDT': {
    name: 'SUI/USDT',
    description: 'Sui to USDT pool',
    poolId: config.pools[config.mmt.network]['SUI-USDT'] || '0x...',
    tokenA: 'SUI',
    tokenB: 'USDT'
  }
};

function buildMomentumKeyboard() {
  return Markup.inlineKeyboard([
    [Markup.button.callback('📊 Analyze Pool Momentum', 'momentum:analyze')],
    [Markup.button.callback('💧 Add Liquidity', 'momentum:liquidity')],
    [Markup.button.callback('💰 Claim Fees', 'momentum:claim')],
    [Markup.button.callback('🔒 Position Management', 'momentum:positions')],
    [Markup.button.callback('⚙️ Settings', 'momentum:settings')],
    [Markup.button.callback('🔙 Back to Main Menu', 'main:back')]
  ]);
}

function buildPoolSelectionKeyboard() {
  const buttons = Object.entries(AVAILABLE_POOLS).map(([key, pool]) => [
    Markup.button.callback(pool.name, `pool:${key}`)
  ]);
  
  buttons.push([Markup.button.callback('🔙 Back', 'momentum:back')]);
  
  return Markup.inlineKeyboard(buttons);
}

async function handleMomentumCommand(ctx) {
  try {
    // Initialize momentum service if not already done
    if (!momentumService.isInitialized) {
      await momentumService.initialize(config.mmt.network);
    }
    
    await ctx.reply(
      '🚀 **Momentum Bot Dashboard**\n\n' +
      'Welcome to the Momentum Trading Bot! Here you can:\n\n' +
      '• 📊 Analyze pool momentum and get trading signals\n' +
      '• 💧 Add liquidity to profitable pools\n' +
      '• 💰 Claim fees from your positions\n' +
      '• 🔒 Manage your liquidity positions\n\n' +
      'Select an option below:',
      {
        parse_mode: 'Markdown',
        ...buildMomentumKeyboard()
      }
    );
  } catch (error) {
    log.error('Momentum command error:', error);
    await ctx.reply('❌ Error initializing momentum service. Please try again.');
  }
}

async function handleMomentumCallback(ctx) {
  try {
    const data = ctx.callbackQuery.data;
    
    if (data === 'momentum:analyze') {
      await handleAnalyzeCallback(ctx);
    } else if (data === 'momentum:liquidity') {
      await handleLiquidityCallback(ctx);
    } else if (data === 'momentum:claim') {
      await handleClaimCallback(ctx);
    } else if (data === 'momentum:positions') {
      await handlePositionsCallback(ctx);
    } else if (data === 'momentum:settings') {
      await handleSettingsCallback(ctx);
    } else if (data === 'momentum:back') {
      await handleBackCallback(ctx);
    } else {
      await ctx.answerCbQuery('Unknown momentum option');
    }
  } catch (error) {
    log.error('Momentum callback error:', error);
    await ctx.answerCbQuery('❌ Error processing request');
  }
}

async function handleAnalyzeCallback(ctx) {
  await ctx.editMessageText(
    '📊 **Pool Momentum Analysis**\n\n' +
    'Select a pool to analyze for momentum signals:',
    {
      parse_mode: 'Markdown',
      ...buildPoolSelectionKeyboard()
    }
  );
}

async function handlePoolAnalysis(ctx, poolKey) {
  try {
    const pool = AVAILABLE_POOLS[poolKey];
    if (!pool) {
      return await ctx.reply('❌ Invalid pool selected');
    }

    await ctx.answerCbQuery(`Analyzing ${pool.name} momentum...`, { show_alert: false });

    const analysis = await momentumService.analyzePoolMomentum(pool.poolId, config.momentum.defaultTimeframe);
    
    const momentum = analysis.momentum;
    const recommendation = analysis.recommendation;
    
    // Create recommendation emoji
    const recommendationEmoji = {
      'STRONG_BUY': '🟢',
      'BUY': '🟡',
      'HOLD': '⚪',
      'SELL': '🔴',
      'STRONG_SELL': '🔴'
    }[recommendation] || '⚪';

    const message = [
      `📊 **${pool.name} Momentum Analysis**`,
      `⏰ Timeframe: ${analysis.timeframe}`,
      '',
      `📈 **Momentum Score**: ${momentum.momentumScore.toFixed(2)}`,
      `💰 **Price Change**: ${momentum.priceChange > 0 ? '+' : ''}${momentum.priceChange.toFixed(2)}%`,
      `📊 **Volume Change**: ${momentum.volumeChange > 0 ? '+' : ''}${momentum.volumeChange.toFixed(2)}%`,
      `📉 **Volatility**: ${momentum.volatility.toFixed(2)}%`,
      '',
      `🎯 **Recommendation**: ${recommendationEmoji} ${recommendation}`,
      '',
      `Pool ID: \`${pool.poolId}\``
    ].join('\n');

    const keyboard = Markup.inlineKeyboard([
      [Markup.button.callback('🔄 Refresh Analysis', `pool:${poolKey}`)],
      [Markup.button.callback('💧 Add Liquidity', `liquidity:${poolKey}`)],
      [Markup.button.callback('🔙 Back to Pools', 'momentum:analyze')]
    ]);

    await ctx.editMessageText(message, {
      parse_mode: 'Markdown',
      ...keyboard
    });

  } catch (error) {
    log.error('Pool analysis error:', error);
    await ctx.reply('❌ Error analyzing pool momentum. Please try again.');
  }
}

async function handleLiquidityCallback(ctx) {
  await ctx.editMessageText(
    '💧 **Add Liquidity**\n\n' +
    'Select a pool to add liquidity:',
    {
      parse_mode: 'Markdown',
      ...buildPoolSelectionKeyboard()
    }
  );
}

async function handleClaimCallback(ctx) {
  await ctx.reply(
    '💰 **Claim Fees**\n\n' +
    'This feature will be available soon!\n\n' +
    'You\'ll be able to claim accumulated fees from your liquidity positions.',
    {
      parse_mode: 'Markdown',
      ...Markup.inlineKeyboard([
        [Markup.button.callback('🔙 Back', 'momentum:back')]
      ])
    }
  );
}

async function handlePositionsCallback(ctx) {
  await ctx.reply(
    '🔒 **Position Management**\n\n' +
    'This feature will be available soon!\n\n' +
    'You\'ll be able to view, manage, and close your liquidity positions.',
    {
      parse_mode: 'Markdown',
      ...Markup.inlineKeyboard([
        [Markup.button.callback('🔙 Back', 'momentum:back')]
      ])
    }
  );
}

async function handleSettingsCallback(ctx) {
  const settings = [
    '⚙️ **Momentum Bot Settings**\n',
    `🌐 **Network**: ${config.mmt.network}`,
    `⏰ **Update Interval**: ${config.momentum.updateInterval / 60000} minutes`,
    `📊 **Min Momentum Score**: ${config.momentum.minMomentumScore}`,
    `🔢 **Max Positions**: ${config.momentum.maxPositions}`,
    `📉 **Default Slippage**: ${config.mmt.defaultSlippageBps / 100}%`
  ].join('\n');

  await ctx.editMessageText(settings, {
    parse_mode: 'Markdown',
    ...Markup.inlineKeyboard([
      [Markup.button.callback('🔙 Back', 'momentum:back')]
    ])
  });
}

async function handleBackCallback(ctx) {
  await handleMomentumCommand(ctx);
}

// Handle pool-specific callbacks
async function handlePoolCallback(ctx) {
  const data = ctx.callbackQuery.data;
  
  if (data.startsWith('pool:')) {
    const poolKey = data.replace('pool:', '');
    await handlePoolAnalysis(ctx, poolKey);
  } else if (data.startsWith('liquidity:')) {
    const poolKey = data.replace('liquidity:', '');
    await handleLiquidityPool(ctx, poolKey);
  }
}

async function handleLiquidityPool(ctx, poolKey) {
  const pool = AVAILABLE_POOLS[poolKey];
  if (!pool) {
    return await ctx.reply('❌ Invalid pool selected');
  }

  await ctx.editMessageText(
    `💧 **Add Liquidity to ${pool.name}**\n\n` +
    'This feature will be available soon!\n\n' +
    'You\'ll be able to add liquidity with custom amounts and price ranges.',
    {
      parse_mode: 'Markdown',
      ...Markup.inlineKeyboard([
        [Markup.button.callback('🔙 Back to Pools', 'momentum:liquidity')]
      ])
    }
  );
}

module.exports = {
  handleMomentumCommand,
  handleMomentumCallback,
  handlePoolCallback,
  buildMomentumKeyboard
}; 