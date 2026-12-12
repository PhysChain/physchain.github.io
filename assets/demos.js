window.PHYSCHAIN_DEMOS = {
  robodojo: [
    {
      id: "fasten_screws",
      title: "Fasten Screws",
      dimension: "Precision",
      badge: "Precision · 100/100 · 3 Views",
      detail: "Bimanual precision alignment and fastening of threaded screws using synchronized left-wrist, head, and right-wrist views.",
      video: "assets/videos/robodojo/fasten_screws.mp4",
      poster: "assets/posters/robodojo_fasten_screws.jpg"
    },
    {
      id: "play_stacking_toy",
      title: "Play Stacking Toy",
      dimension: "Long-Horizon",
      badge: "Long-Horizon · 100/100 · 3 Views",
      detail: "Multi-stage ring stacking requiring ordered size preconditions and collision-free clearance over the peg.",
      video: "assets/videos/robodojo/play_stacking_toy.mp4",
      poster: "assets/posters/robodojo_play_stacking_toy.jpg"
    },
    {
      id: "hang_mugs",
      title: "Hang Mugs on Rack",
      dimension: "Long-Horizon",
      badge: "Long-Horizon · 100/100 · 3 Views",
      detail: "Reorienting mug handles and aligning clearance trajectories to securely hook mugs onto rack pegs.",
      video: "assets/videos/robodojo/hang_mugs.mp4",
      poster: "assets/posters/robodojo_hang_mugs.jpg"
    },
    {
      id: "organize_table",
      title: "Organize Table",
      dimension: "Long-Horizon",
      badge: "Long-Horizon · 100/100 · 3 Views",
      detail: "Multi-object tabletop tidying via scene-grounded Action Chains that avoid knocking over adjacent items.",
      video: "assets/videos/robodojo/organize_table.mp4",
      poster: "assets/posters/robodojo_organize_table.jpg"
    },
    {
      id: "sort_nesting_dolls_by_size",
      title: "Sort Nesting Dolls by Size",
      dimension: "Memory",
      badge: "Memory · 100/100 · 3 Views",
      detail: "Comparing relative sizes across viewpoints and arranging nesting dolls into strict monotonic order.",
      video: "assets/videos/robodojo/sort_nesting_dolls_by_size.mp4",
      poster: "assets/posters/robodojo_sort_nesting_dolls_by_size.jpg"
    },
    {
      id: "play_tic_tac_toe",
      title: "Play Tic-Tac-Toe",
      dimension: "Open",
      badge: "Open · 100/100 · 3 Views",
      detail: "Visual board-state reasoning combined with precise token placement to complete a winning line.",
      video: "assets/videos/robodojo/play_tic_tac_toe.mp4",
      poster: "assets/posters/robodojo_play_tic_tac_toe.jpg"
    },
    {
      id: "fold_clothes",
      title: "Fold Clothes",
      dimension: "Long-Horizon",
      badge: "Long-Horizon · 100/100 · 3 Views",
      detail: "Sequential deformable garment manipulation with bimanual grasp-and-fold coordination.",
      video: "assets/videos/robodojo/fold_clothes.mp4",
      poster: "assets/posters/robodojo_fold_clothes.jpg"
    },
    {
      id: "pour_liquid_into_cup",
      title: "Pour Liquid into Cup",
      dimension: "Generalization",
      badge: "Generalization · 100/100 · 3 Views",
      detail: "Controlled grasp, lift, spout alignment, and tilt angle to pour cleanly into the target cup.",
      video: "assets/videos/robodojo/pour_liquid_into_cup.mp4",
      poster: "assets/posters/robodojo_pour_liquid_into_cup.jpg"
    },
    {
      id: "cover_blocks",
      title: "Cover Blocks",
      dimension: "Long-Horizon",
      badge: "Long-Horizon · 100/100 · 3 Views",
      detail: "Lifting lids with adequate vertical clearance to cover target blocks without displacing them.",
      video: "assets/videos/robodojo/cover_blocks.mp4",
      poster: "assets/posters/robodojo_cover_blocks.jpg"
    },
    {
      id: "deposit_coin",
      title: "Deposit Coin",
      dimension: "Precision",
      badge: "Precision · 100/100 · 3 Views",
      detail: "Fine-grained grasp and slot alignment to insert a thin coin cleanly into the piggy bank slot.",
      video: "assets/videos/robodojo/deposit_coin.mp4",
      poster: "assets/posters/robodojo_deposit_coin.jpg"
    },
    {
      id: "push_T",
      title: "Push-T",
      dimension: "Generalization",
      badge: "Generalization · 100/100 · 3 Views",
      detail: "Non-prehensile contact reasoning to slide and rotate the T-block onto the target silhouette.",
      video: "assets/videos/robodojo/push_T.mp4",
      poster: "assets/posters/robodojo_push_T.jpg"
    },
    {
      id: "solve_equation",
      title: "Solve Equation",
      dimension: "Open",
      badge: "Open · 100/100 · 3 Views",
      detail: "Visual arithmetic reasoning paired with accurate tile selection and placement.",
      video: "assets/videos/robodojo/solve_equation.mp4",
      poster: "assets/posters/robodojo_solve_equation.jpg"
    }
  ],
  calvin: [
    {
      id: "seq_0009",
      title: "Seq #0009 · 5/5 Complete (PhysChain Agent Takeover)",
      badge: "5/5 Chain · Agent Takeover",
      chain: "push red block left → lift blue block → place in slider → turn on lightbulb → move slider right",
      detail: "Full 5-instruction CALVIN ABC→D chain where PhysChain agent intervenes with 242 steps of grounded physical reasoning to complete all 5 sequential subtasks.",
      video: "assets/videos/calvin/seq_0009.mp4",
      poster: "assets/posters/calvin_seq_0009.jpg"
    },
    {
      id: "seq_0546",
      title: "Seq #0546 · 5/5 Complete (PhysChain Agent Takeover)",
      badge: "5/5 Chain · Agent Takeover",
      chain: "push red block right → turn on lightbulb → lift red block → place in slider → open drawer",
      detail: "Full 5-instruction chain featuring 179 steps of PhysChain agent takeover to recover and finish the slider-and-drawer sequence.",
      video: "assets/videos/calvin/seq_0546.mp4",
      poster: "assets/posters/calvin_seq_0546.jpg"
    },
    {
      id: "seq_0315",
      title: "Seq #0315 · 5/5 Complete (PhysChain Agent Takeover)",
      badge: "5/5 Chain · Agent Takeover",
      chain: "push pink block left → turn on LED → push into drawer → move slider left → close drawer",
      detail: "Full 5-instruction chain where PhysChain resolves drawer/slider preconditions with 109 agent steps for 5/5 completion.",
      video: "assets/videos/calvin/seq_0315.mp4",
      poster: "assets/posters/calvin_seq_0315.jpg"
    },
    {
      id: "seq_0000",
      title: "Seq #0000 · 5/5 Complete",
      badge: "5/5 Chain · Slider & Light",
      chain: "rotate blue block right → move slider right → lift red block (slider) → place in slider → turn off lightbulb",
      detail: "Demonstrates slider clearance before retrieving and replacing the red block inside the cabinet shelf.",
      video: "assets/videos/calvin/seq_0000.mp4",
      poster: "assets/posters/calvin_seq_0000.jpg"
    },
    {
      id: "seq_0956",
      title: "Seq #0956 · 5/5 Complete",
      badge: "5/5 Chain · Drawer & Slider",
      chain: "open drawer → push red block left → move slider right → lift pink block (slider) → place in slider",
      detail: "Coordinated articulated-part manipulation (drawer + sliding door) enabling unobstructed block grasping.",
      video: "assets/videos/calvin/seq_0956.mp4",
      poster: "assets/posters/calvin_seq_0956.jpg"
    },
    {
      id: "seq_0010",
      title: "Seq #0010 · 5/5 Complete",
      badge: "5/5 Chain · Drawer Place",
      chain: "rotate blue block left → lift blue block → place in drawer → move slider right → turn off lightbulb",
      detail: "Rotation, grasping, drawer placement, slider motion, and switch toggling executed in one continuous rollout.",
      video: "assets/videos/calvin/seq_0010.mp4",
      poster: "assets/posters/calvin_seq_0010.jpg"
    },
    {
      id: "seq_0014",
      title: "Seq #0014 · 5/5 Complete",
      badge: "5/5 Chain · Block Stacking",
      chain: "lift red block (slider) → stack block → move slider left → turn off LED → open drawer",
      detail: "Retrieving a block from inside the cabinet and stacking it cleanly on another block before articulated manipulation.",
      video: "assets/videos/calvin/seq_0014.mp4",
      poster: "assets/posters/calvin_seq_0014.jpg"
    },
    {
      id: "seq_0006",
      title: "Seq #0006 · 5/5 Complete",
      badge: "5/5 Chain · Stack & Drawer",
      chain: "open drawer → rotate red block right → turn on LED → lift pink block → stack block",
      detail: "Five-step chain combining drawer actuation, in-hand rotation, LED toggle, and precision block stacking.",
      video: "assets/videos/calvin/seq_0006.mp4",
      poster: "assets/posters/calvin_seq_0006.jpg"
    }
  ],
  real: [
    {
      id: "real_house_assembly",
      title: "Four-Layer House Assembly (Franka Emika · 4 Synchronized Views)",
      badge: "Long-Horizon · 7×",
      detail: "PhysChain executes an ordered Action Chain guided by induced support-spacing and alignment preconditions across 4 camera views (kinect_0, kinect_1, realsense_0, realsense_1) to stack two cylindrical bases, a blue beam, a yellow arch, and a triangular roof.",
      video: "assets/videos/real/real_house_assembly.mp4",
      poster: "assets/posters/real_house_assembly.jpg",
      aspect: "aspect-real"
    }
  ]
};
