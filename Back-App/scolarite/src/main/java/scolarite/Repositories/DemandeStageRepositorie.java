package scolarite.Repositories;

import org.springframework.data.repository.CrudRepository;

import scolarite.Models.DemandeStage;
import scolarite.Models.Etudiants;

public interface DemandeStageRepositorie extends CrudRepository<DemandeStage, Integer> {
	DemandeStage findByEtudiant(Etudiants etudiant);

}
