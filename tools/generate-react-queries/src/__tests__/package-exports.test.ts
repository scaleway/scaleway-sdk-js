import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { defaultConfig } from '../config.ts'
import { updatePackageJsonExports } from '../package-exports.ts'

const addNamespace = (namespace: string, subPath: string) => {
  const directory = path.join(defaultConfig.outputDir, namespace, subPath)
  mkdirSync(directory, { recursive: true })
  writeFileSync(path.join(directory, defaultConfig.naming.indexFile), '')
}

const updateExports = (exports: Record<string, unknown>): unknown => {
  writeFileSync('package.json', JSON.stringify({ name: 'hooks', version: '1.0.0', exports }))
  updatePackageJsonExports(defaultConfig)

  return JSON.parse(readFileSync('package.json', 'utf8'))
}

describe('updatePackageJsonExports', () => {
  const initialDirectory = process.cwd()
  let directory = ''

  beforeEach(() => {
    vi.spyOn(console, 'log').mockReturnValue()
    directory = mkdtempSync(path.join(tmpdir(), 'package-exports-'))
    process.chdir(directory)
  })

  afterEach(() => {
    process.chdir(initialDirectory)
    rmSync(directory, { recursive: true })
    vi.restoreAllMocks()
  })

  it('exports the generated and custom queries', () => {
    addNamespace('instancev1', defaultConfig.generatedPath)
    addNamespace('instancev1', defaultConfig.customPath)

    expect(updateExports({})).toStrictEqual({
      name: 'hooks',
      version: '1.0.0',
      exports: {
        './instancev1/custom': {
          default: './dist/queries/instancev1/custom/index.js',
          types: './dist/queries/instancev1/custom/index.d.ts',
        },
        './instancev1': {
          default: './dist/queries/instancev1/generated/index.js',
          types: './dist/queries/instancev1/generated/index.d.ts',
        },
      },
    })
  })

  it('drops the exports of queries that no longer exist', () => {
    addNamespace('vpcgwv2', defaultConfig.generatedPath)

    const packageJson = updateExports({
      './mocks*': { default: './mocks/*/index.ts', types: './mocks/*/index.ts' },
      './vpcgwv1': {
        default: './dist/queries/vpcgwv1/generated/index.js',
        types: './dist/queries/vpcgwv1/generated/index.d.ts',
      },
    })

    expect(packageJson).toHaveProperty('exports', {
      './vpcgwv2': {
        default: './dist/queries/vpcgwv2/generated/index.js',
        types: './dist/queries/vpcgwv2/generated/index.d.ts',
      },
    })
  })
})
