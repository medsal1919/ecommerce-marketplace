<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    
        public function up(): void
    {
        Schema::create('variation_types', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->foreignId('product_id')
                 ->constrained()->cascadeOnDelete();
            $table->string('type')->default('Select');
            $table->timestamps();
            
        });

        Schema::create('variation_type_options', function (Blueprint $table) {
            $table->id();
            $table->foreignId('variation_type_id')
                ->constrained()
                ->cascadeOnDelete();
            $table->string('name');
            $table->timestamps();
        });

        Schema::create('product_variations', function (Blueprint $table) {
            $table->id();
            $table->foreignId('product_id')
                ->constrained()
                ->cascadeOnDelete();
            $table->decimal('price', 10, 2)->nullable();
            $table->unsignedInteger('quantity')->nullable();
            $table->timestamps();
        });

        Schema::create('product_variation_option', function (Blueprint $table) {
            $table->foreignId('product_variation_id')
                ->constrained()
                ->cascadeOnDelete();
            $table->foreignId('variation_type_option_id')
                ->constrained()
                ->cascadeOnDelete();
            $table->primary(['product_variation_id', 'variation_type_option_id']);
        });
    }

    
    

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('product_variation_option');
        Schema::dropIfExists('product_variations');
        Schema::dropIfExists('variation_type_options');
        Schema::dropIfExists('variation_types');
    }
};
