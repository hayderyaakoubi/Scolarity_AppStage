package scolarite.Repositories;

import org.springframework.data.repository.CrudRepository;

import scolarite.Models.ConventionStage;
import scolarite.Models.Etudiants;


public interface ConventionStageRepositorie extends CrudRepository<ConventionStage, Integer> {

	ConventionStage findByEtudiant(Etudiants etudiant);
}
