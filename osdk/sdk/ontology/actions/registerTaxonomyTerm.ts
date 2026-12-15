import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerTaxonomyTerm {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    parentTermId: {
      displayName: 'ParentTermId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    termCode: {
      displayName: 'TermCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    termLabel: {
      displayName: 'TermLabel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Adds or updates a taxonomy term used to classify verdicts by threat family or behavioral category.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly parentTermId: ActionParam.PrimitiveType<'string'>;

    readonly termCode: ActionParam.PrimitiveType<'string'>;

    readonly termLabel: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Adds or updates a taxonomy term used to classify verdicts by threat family or behavioral category.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerTaxonomyTerm.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerTaxonomyTerm.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Adds or updates a taxonomy term used to classify verdicts by threat family or behavioral category.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} parentTermId
 * @param {ActionParam.PrimitiveType<"string">} termCode
 * @param {ActionParam.PrimitiveType<"string">} termLabel
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerTaxonomyTerm extends ActionDefinition<registerTaxonomyTerm.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerTaxonomyTerm';
    description: 'Adds or updates a taxonomy term used to classify verdicts by threat family or behavioral category.';
    displayName: 'Register Taxonomy Term';
    modifiedEntities: {
      TaxonomyTerm: {
        created: true;
        modified: false;
      };
    };
    parameters: registerTaxonomyTerm.ParamsDefinition;
    rid: 'ri.action.register-taxonomy-term';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-taxonomy-term';

    signatures: registerTaxonomyTerm.Signatures;
  };
  apiName: 'registerTaxonomyTerm';
  type: 'action';
  unsanitizedApiName: 'register-taxonomy-term';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerTaxonomyTerm: registerTaxonomyTerm = {
  apiName: 'registerTaxonomyTerm',
  type: 'action',
  unsanitizedApiName: 'register-taxonomy-term',
  osdkMetadata: $osdkMetadata,
};
