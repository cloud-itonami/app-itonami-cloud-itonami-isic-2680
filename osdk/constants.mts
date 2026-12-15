export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-2680" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-268-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.magneticopticalmediaplantoperations" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic2680" as const;
export const ONTOLOGY_DISPLAY_NAME = "ISIC 2680 Magnetic & Optical Media Plant Operations" as const;
export const ONTOLOGY_SUMMARY = "Ontology for autonomous plant-operations coordination of magnetic-tape coating and optical-disc injection-molding/data-stamping lines, covering production batches, equipment maintenance, safety flags," as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/magnetic-optical-media-plant-operations-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ProductionBatch": "entityId",
  "ManufacturingLineEquipment": "entityId",
  "SafetyConcernFlag": "entityId",
  "OutboundShipment": "entityId",
  "AuditLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "log-production-batch": {
    "objectType": "ProductionBatch",
    "primaryKey": "entityId"
  },
  "schedule-equipment-maintenance": {
    "objectType": "ManufacturingLineEquipment",
    "primaryKey": "entityId"
  },
  "raise-safety-concern": {
    "objectType": "SafetyConcernFlag",
    "primaryKey": "entityId"
  },
  "dispatch-outbound-shipment": {
    "objectType": "OutboundShipment",
    "primaryKey": "entityId"
  },
  "append-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
