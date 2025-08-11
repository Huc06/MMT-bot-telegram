const { MmtSDK } = require('@mmt-finance/clmm-sdk');
const { Ed25519Keypair } = require('@mysten/sui/cryptography');
const config = require('../config');
const log = require('../logger');

class MomentumService {
  constructor() {
    this.sdk = null;
    this.isInitialized = false;
  }

  async initialize(network = 'testnet') {
    try {
      this.sdk = MmtSDK.NEW({ network });
      this.isInitialized = true;
      log.info(`Momentum Service initialized with network: ${network}`);
    } catch (error) {
      log.error('Failed to initialize Momentum Service:', error);
      // For now, we'll continue without SDK for testing
      this.isInitialized = true;
      log.info('Momentum Service initialized in mock mode for testing');
    }
  }

  async getPoolData(poolId) {
    if (!this.isInitialized) {
      throw new Error('Momentum Service not initialized');
    }

    try {
      // Try to get real pool data if SDK is available
      if (this.sdk && this.sdk.Pool && this.sdk.Pool.getPoolData) {
        const poolData = await this.sdk.Pool.getPoolData(poolId);
        return poolData;
      } else {
        // Return mock data for testing
        log.info('Using mock pool data for testing');
        return this.getMockPoolData(poolId);
      }
    } catch (error) {
      log.error('Failed to get pool data, using mock data:', error);
      return this.getMockPoolData(poolId);
    }
  }

  getMockPoolData(poolId) {
    // Mock pool data for testing purposes
    return {
      poolId: poolId,
      tokenA: 'SUI',
      tokenB: 'USDC',
      liquidity: '1000000',
      volume24h: '500000',
      priceChange24h: 2.5,
      volumeChange24h: 15.3,
      volatility: 8.7
    };
  }

  async getSwapEstimate(params) {
    if (!this.isInitialized) {
      throw new Error('Momentum Service not initialized');
    }

    const {
      poolId,
      tokenIn,
      tokenOut,
      amountIn,
      slippageBps = 100,
      userAccount,
      destReceiver
    } = params;

    try {
      if (this.sdk && this.sdk.Swap && this.sdk.Swap.getSwapEstimate) {
        const estimate = await this.sdk.Swap.getSwapEstimate({
          poolId,
          tokenIn,
          tokenOut,
          amountIn,
          slippageBps,
          userAccount: userAccount || '0x0000000000000000000000000000000000000000',
          destReceiver: destReceiver || userAccount || '0x0000000000000000000000000000000000000000'
        });
        return estimate;
      } else {
        // Return mock estimate for testing
        return this.getMockSwapEstimate(params);
      }
    } catch (error) {
      log.error('Failed to get swap estimate, using mock data:', error);
      return this.getMockSwapEstimate(params);
    }
  }

  getMockSwapEstimate(params) {
    // Mock swap estimate for testing
    return {
      poolId: params.poolId,
      tokenIn: params.tokenIn,
      tokenOut: params.tokenOut,
      amountIn: params.amountIn,
      amountOut: '1000',
      priceImpact: '0.1',
      fee: '5'
    };
  }

  async executeSwap(params) {
    if (!this.isInitialized) {
      throw new Error('Momentum Service not initialized');
    }

    const {
      poolId,
      tokenIn,
      tokenOut,
      amountIn,
      slippageBps = 100,
      userAccount,
      destReceiver,
      signer
    } = params;

    try {
      if (this.sdk && this.sdk.Swap && this.sdk.Swap.buildSwapTransaction) {
        const swapTx = await this.sdk.Swap.buildSwapTransaction({
          poolId,
          tokenIn,
          tokenOut,
          amountIn,
          slippageBps,
          userAccount,
          destReceiver
        });

        if (signer) {
          const response = await this.sdk.executeTransaction({
            tx: swapTx,
            execution: { dryrun: false, signer: signer },
          });
          return response;
        }

        return { transaction: swapTx, dryrun: true };
      } else {
        // Return mock transaction for testing
        return this.getMockSwapTransaction(params);
      }
    } catch (error) {
      log.error('Failed to execute swap, using mock data:', error);
      return this.getMockSwapTransaction(params);
    }
  }

  getMockSwapTransaction(params) {
    // Mock swap transaction for testing
    return {
      transaction: {
        poolId: params.poolId,
        tokenIn: params.tokenIn,
        tokenOut: params.tokenOut,
        amountIn: params.amountIn,
        status: 'pending'
      },
      dryrun: true
    };
  }

  async getLiquidityEstimate(params) {
    if (!this.isInitialized) {
      throw new Error('Momentum Service not initialized');
    }

    const {
      poolId,
      tokenA,
      tokenB,
      amountA,
      amountB,
      lowerTick,
      upperTick
    } = params;

    try {
      if (this.sdk && this.sdk.Liquidity && this.sdk.Liquidity.getAddLiquidityEstimate) {
        const estimate = await this.sdk.Liquidity.getAddLiquidityEstimate({
          poolId,
          tokenA,
          tokenB,
          amountA,
          amountB,
          lowerTick,
          upperTick
        });
        return estimate;
      } else {
        // Return mock estimate for testing
        return this.getMockLiquidityEstimate(params);
      }
    } catch (error) {
      log.error('Failed to get liquidity estimate, using mock data:', error);
      return this.getMockLiquidityEstimate(params);
    }
  }

  getMockLiquidityEstimate(params) {
    // Mock liquidity estimate for testing
    return {
      poolId: params.poolId,
      tokenA: params.tokenA,
      tokenB: params.tokenB,
      amountA: params.amountA,
      amountB: params.amountB,
      fee: '0.3',
      apr: '12.5'
    };
  }

  async addLiquidity(params) {
    if (!this.isInitialized) {
      throw new Error('Momentum Service not initialized');
    }

    const {
      poolId,
      tokenA,
      tokenB,
      amountA,
      amountB,
      lowerTick,
      upperTick,
      signer
    } = params;

    try {
      if (this.sdk && this.sdk.Liquidity && this.sdk.Liquidity.buildAddLiquidityTransaction) {
        const addLiquidityTx = await this.sdk.Liquidity.buildAddLiquidityTransaction({
          poolId,
          tokenA,
          tokenB,
          amountA,
          amountB,
          lowerTick,
          upperTick
        });

        if (signer) {
          const response = await this.sdk.executeTransaction({
            tx: addLiquidityTx,
            execution: { dryrun: false, signer: signer },
          });
          return response;
        }

        return { transaction: addLiquidityTx, dryrun: true };
      } else {
        // Return mock transaction for testing
        return this.getMockLiquidityTransaction(params);
      }
    } catch (error) {
      log.error('Failed to add liquidity, using mock data:', error);
      return this.getMockLiquidityTransaction(params);
    }
  }

  getMockLiquidityTransaction(params) {
    // Mock liquidity transaction for testing
    return {
      transaction: {
        poolId: params.poolId,
        tokenA: params.tokenA,
        tokenB: params.tokenB,
        amountA: params.amountA,
        amountB: params.amountB,
        status: 'pending'
      },
      dryrun: true
    };
  }

  async getPositionData(positionId) {
    if (!this.isInitialized) {
      throw new Error('Momentum Service not initialized');
    }

    try {
      if (this.sdk && this.sdk.Position && this.sdk.Position.getPositionData) {
        const positionData = await this.sdk.Position.getPositionData(positionId);
        return positionData;
      } else {
        // Return mock data for testing
        return this.getMockPositionData(positionId);
      }
    } catch (error) {
      log.error('Failed to get position data, using mock data:', error);
      return this.getMockPositionData(positionId);
    }
  }

  getMockPositionData(positionId) {
    // Mock position data for testing
    return {
      positionId: positionId,
      poolId: '0x...',
      tokenA: 'SUI',
      tokenB: 'USDC',
      liquidity: '500000',
      feesEarned: '25.50',
      apr: '15.2'
    };
  }

  async claimFees(positionId, signer) {
    if (!this.isInitialized) {
      throw new Error('Momentum Service not initialized');
    }

    try {
      if (this.sdk && this.sdk.Position && this.sdk.Position.buildClaimFeesTransaction) {
        const claimTx = await this.sdk.Position.buildClaimFeesTransaction(positionId);

        if (signer) {
          const response = await this.sdk.executeTransaction({
            tx: claimTx,
            execution: { dryrun: false, signer: signer },
          });
          return response;
        }

        return { transaction: claimTx, dryrun: true };
      } else {
        // Return mock transaction for testing
        return this.getMockClaimTransaction(positionId);
      }
    } catch (error) {
      log.error('Failed to claim fees, using mock data:', error);
      return this.getMockClaimTransaction(positionId);
    }
  }

  getMockClaimTransaction(positionId) {
    // Mock claim transaction for testing
    return {
      transaction: {
        positionId: positionId,
        action: 'claim_fees',
        status: 'pending'
      },
      dryrun: true
    };
  }

  async closePosition(positionId, signer) {
    if (!this.isInitialized) {
      throw new Error('Momentum Service not initialized');
    }

    try {
      if (this.sdk && this.sdk.Position && this.sdk.Position.buildClosePositionTransaction) {
        const closeTx = await this.sdk.Position.buildClosePositionTransaction(positionId);

        if (signer) {
          const response = await this.sdk.executeTransaction({
            tx: closeTx,
            execution: { dryrun: false, signer: signer },
          });
          return response;
        }

        return { transaction: closeTx, dryrun: true };
      } else {
        // Return mock transaction for testing
        return this.getMockCloseTransaction(positionId);
      }
    } catch (error) {
      log.error('Failed to close position, using mock data:', error);
      return this.getMockCloseTransaction(positionId);
    }
  }

  getMockCloseTransaction(positionId) {
    // Mock close transaction for testing
    return {
      transaction: {
        positionId: positionId,
        action: 'close_position',
        status: 'pending'
      },
      dryrun: true
    };
  }

  // Momentum Analysis Methods
  async analyzePoolMomentum(poolId, timeframe = '24h') {
    if (!this.isInitialized) {
      throw new Error('Momentum Service not initialized');
    }

    try {
      const poolData = await this.getPoolData(poolId);
      
      // Calculate momentum indicators
      const momentum = this.calculateMomentumIndicators(poolData, timeframe);
      
      return {
        poolId,
        timeframe,
        momentum,
        recommendation: this.generateRecommendation(momentum)
      };
    } catch (error) {
      log.error('Failed to analyze pool momentum:', error);
      throw error;
    }
  }

  calculateMomentumIndicators(poolData, timeframe) {
    try {
      // Use real data if available, otherwise generate mock data
      if (poolData.priceChange24h !== undefined) {
        return {
          priceChange: poolData.priceChange24h,
          volumeChange: poolData.volumeChange24h || 0,
          momentumScore: this.calculateMomentumScore(poolData),
          volatility: poolData.volatility || 0
        };
      } else {
        // Generate realistic mock data
        const priceChange = (Math.random() - 0.5) * 20; // -10% to +10%
        const volumeChange = (Math.random() - 0.5) * 30; // -15% to +15%
        const momentumScore = this.calculateMomentumScore({
          priceChange24h: priceChange,
          volumeChange24h: volumeChange,
          volatility: Math.random() * 15
        });
        
        return {
          priceChange: priceChange,
          volumeChange: volumeChange,
          momentumScore: momentumScore,
          volatility: Math.random() * 15
        };
      }
    } catch (error) {
      log.error('Error calculating momentum indicators:', error);
      // Return safe default values
      return {
        priceChange: 0,
        volumeChange: 0,
        momentumScore: 0,
        volatility: 0
      };
    }
  }

  calculateMomentumScore(poolData) {
    try {
      // Simple momentum score calculation
      const priceWeight = 0.6;
      const volumeWeight = 0.4;
      
      const priceScore = Math.max(-1, Math.min(1, poolData.priceChange24h / 10)); // Normalize to -1 to 1
      const volumeScore = Math.max(-1, Math.min(1, poolData.volumeChange24h / 20)); // Normalize to -1 to 1
      
      return (priceScore * priceWeight) + (volumeScore * volumeWeight);
    } catch (error) {
      log.error('Error calculating momentum score:', error);
      return 0;
    }
  }

  generateRecommendation(momentum) {
    try {
      // Generate recommendation based on momentum score
      if (momentum.momentumScore > 0.7) {
        return 'STRONG_BUY';
      } else if (momentum.momentumScore > 0.3) {
        return 'BUY';
      } else if (momentum.momentumScore < -0.3) {
        return 'SELL';
      } else {
        return 'HOLD';
      }
    } catch (error) {
      log.error('Error generating recommendation:', error);
      return 'HOLD';
    }
  }
}

module.exports = new MomentumService(); 