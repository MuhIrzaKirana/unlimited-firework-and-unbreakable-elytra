import {
  world,
  system,
  EquipmentSlot,
  Player,
  EntityInventoryComponent,
  EntityComponentTypes,
} from "@minecraft/server";

function refillFireworks(player: Player) {
  const inventory = player.getComponent("inventory") as
    | EntityInventoryComponent
    | undefined;
  if (!inventory) return;
  const container = inventory.container;
  if (!container) return;
  const slot = container.getSlot(player.selectedSlotIndex);
  if (!slot.hasItem()) return;
  if (slot.typeId !== "minecraft:firework_rocket") return;
  if (slot.amount < 63) {
    slot.amount = 64;
  }
}

function makeElytraUnbreakble(player: Player) {
  const equippable = player.getComponent(EntityComponentTypes.Equippable);
  if (!equippable) return;
  const chest = equippable.getEquipment(EquipmentSlot.Chest);
  if (!chest) return;
  if (chest.typeId !== "minecraft:elytra") return;
  const durability = chest.getComponent("minecraft:durability");
  if (!durability) return;
  if (durability.unbreakable) return;
  durability.unbreakable = true;
  equippable.setEquipment(EquipmentSlot.Chest, chest);
}

system.runInterval(() => {
  for (const player of world.getAllPlayers()) {
    refillFireworks(player);
    makeElytraUnbreakble(player);
  }
}, 5);
