import { world, system } from "@minecraft/server";

// Sol elde tutulan eşyayı düzenli kontrol eder
system.runInterval(() => {
  for (const player of world.getAllPlayers()) {
    const equippable = player.getComponent("minecraft:equippable");
    const offhandItem = equippable?.getEquipment("Offhand");

    if (offhandItem) {
      player.onScreenDisplay.setActionBar(
        `Sol el: ${offhandItem.typeId.replace("minecraft:", "")}`
      );
    }
  }
}, 10);
